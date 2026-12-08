#!/usr/bin/env bash
# Starts the Express API and checks its behaviour end to end.
# Usage: bash scripts/ci/smoke-api.sh   (run from the repo root, after `npm --prefix server ci`)
set -uo pipefail

PORT="${PORT:-5099}"
BASE="http://localhost:${PORT}"
LOG="$(mktemp)"
FAILED=0

pass() { echo "  ✓ $1"; }
fail() { echo "  ✗ $1"; FAILED=1; }

# Run in development mode without SMTP so messages are logged instead of emailed.
(cd server && PORT="$PORT" NODE_ENV=development CORS_ORIGIN="http://localhost:5173" \
  SMTP_HOST= SMTP_USER= SMTP_PASS= RATE_LIMIT_MAX=5 node server.js >"$LOG" 2>&1) &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null' EXIT

# Wait up to 15 s for the health endpoint
for _ in $(seq 1 30); do
  curl -fs "$BASE/api/health" >/dev/null 2>&1 && break
  sleep 0.5
done

echo "API smoke test on $BASE"

status() { curl -s -o /tmp/smoke-body.$$ -w '%{http_code}' "$@"; }
post() { status -X POST "$BASE/api/contact" -H 'Content-Type: application/json' "$@"; }
VALID='{"name":"CI Bot","email":"ci@example.com","subject":"Smoke test","message":"Automated smoke test message."}'

code=$(status "$BASE/api/health")
[ "$code" = 200 ] && grep -q '"status":"ok"' /tmp/smoke-body.$$ && pass "GET /api/health → 200 ok" || fail "GET /api/health returned $code"

code=$(status "$BASE/api/does-not-exist")
[ "$code" = 404 ] && pass "unknown API route → 404" || fail "unknown API route returned $code"

code=$(post -d '{"name":"x"}')
[ "$code" = 400 ] && grep -q '"errors"' /tmp/smoke-body.$$ && pass "invalid message → 400 with field errors" || fail "invalid message returned $code"

code=$(post -d "$VALID")
[ "$code" = 200 ] && pass "valid message → 200 (logged in dev mode)" || fail "valid message returned $code"

code=$(post -d '{"name":"Bot","email":"bot@example.com","subject":"spam","message":"spam spam spam","website":"http://spam"}')
[ "$code" = 200 ] && pass "honeypot filled → silently accepted" || fail "honeypot request returned $code"

code=$(post -H 'Origin: https://evil.example' -d "$VALID")
[ "$code" = 403 ] && pass "foreign origin → 403 (CORS)" || fail "foreign origin returned $code"

headers=$(curl -s -D - -o /dev/null "$BASE/api/health")
echo "$headers" | grep -qi '^content-security-policy:' && pass "security headers present (CSP)" || fail "Content-Security-Policy header missing"
echo "$headers" | grep -qi '^x-powered-by:' && fail "X-Powered-By header exposed" || pass "X-Powered-By hidden"

# Rate limit: 5 per window, some already used above → must hit 429 within 6 more
hit=""
for _ in $(seq 1 6); do
  code=$(post -d "$VALID")
  [ "$code" = 429 ] && { hit=1; break; }
done
[ -n "$hit" ] && pass "rate limit → 429 after 5 messages" || fail "rate limit never triggered"

rm -f /tmp/smoke-body.$$
if [ "$FAILED" -ne 0 ]; then
  echo; echo "Server log:"; cat "$LOG"
  echo; echo "API smoke test FAILED."; exit 1
fi
echo; echo "All API checks passed."

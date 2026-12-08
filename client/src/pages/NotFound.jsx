import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="grid min-h-[100svh] place-items-center px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="hud panel-raised w-full max-w-lg p-8 font-mono">
        <p className="text-[13px] text-fg-dim">$ curl -I {typeof window !== 'undefined' ? window.location.pathname : ''}</p>
        <p className="mt-3 text-[13px] text-alert">HTTP/1.1 404 Not Found</p>
        <h1 className="mt-6 font-display text-6xl font-bold text-fg">404</h1>
        <p className="mt-3 font-sans text-fg-mute">This route is outside the perimeter. Let&apos;s get you back to a healthy endpoint.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 bg-signal px-5 py-3 text-sm font-semibold uppercase text-void-950">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </motion.div>
    </section>
  );
}

/**
 * "Where Application Support Meets Reliability Engineering"
 * `today` = what the current role involves; `next` = the SRE / DevOps direction being developed.
 */
export const reliabilityProcess = [
  { step: '01', icon: 'Eye', title: 'Monitor', text: 'Application and infrastructure monitoring.', today: 'Watching production health in Datadog, Splunk and Akamai.', next: 'SLO-driven dashboards and meaningful alerting.' },
  { step: '02', icon: 'Radar', title: 'Detect', text: 'Identifying incidents and anomalies.', today: 'Investigating alerts, 4xx/5xx spikes and unusual traffic.', next: 'Error-budget burn alerts and anomaly detection.' },
  { step: '03', icon: 'Search', title: 'Diagnose', text: 'Troubleshooting and root cause analysis.', today: 'Log analysis, pod restarts, latency and connectivity issues.', next: 'Tracing across services and blameless postmortems.' },
  { step: '04', icon: 'RotateCcw', title: 'Recover', text: 'Restoring services and supporting availability.', today: 'Service restoration alongside dev, QA and infra teams.', next: 'Runbooks and automated remediation.' },
  { step: '05', icon: 'TrendingUp', title: 'Improve', text: 'Automation and reliability improvements.', today: 'Supporting maintenance and reliability improvements.', next: 'CI/CD, Infrastructure as Code and toil reduction.' },
];

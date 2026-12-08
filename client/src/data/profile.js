/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, skills, roadmap status, or projects.
 */

export const CAREER_START = new Date(2023, 9, 1); // October 2023

/** Whole + half years of experience, computed from the real start date. */
export function experienceYears(now = new Date()) {
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth());
  const years = Math.max(0, months) / 12;
  return Math.floor(years * 2) / 2; // e.g. 3.1 -> 3, 2.6 -> 2.5
}

export const profile = {
  name: 'Shyam Rajendra Wasankar',
  shortName: 'Shyam',
  initials: 'SW',
  title: 'Application Support & Maintenance Engineer',
  aspiration: 'Aspiring SRE & DevOps Engineer',
  location: 'Buldhana / Pune, Maharashtra, India',
  email: 'shyam.wasankar2602@gmail.com',
  phone: '+91 9503872129',
  phoneHref: 'tel:+919503872129',
  linkedin: 'https://www.linkedin.com/in/shyam-wasankar',
  linkedinHandle: 'in/shyam-wasankar',
  resume: `${import.meta.env.BASE_URL}Shyam_Wasankar_Resume.pdf`,
  company: 'Tata Consultancy Services (TCS)',
  client: 'Grainger.com',
};

export const navLinks = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const heroTerminal = [
  { key: 'System Status', value: 'Operational', tone: 'neon' },
  { key: 'Monitoring', value: 'Active', tone: 'neon' },
  { key: 'Environment', value: 'Production', tone: 'cyan' },
  { key: 'Observability', value: 'Enabled', tone: 'neon' },
  { key: 'Incident Response', value: 'Ready', tone: 'cyan' },
  { key: 'Availability Target', value: '99.9%+', tone: 'violet' },
];

export const aboutParagraphs = [
  "I'm an Application Support & Maintenance Engineer at Tata Consultancy Services with experience supporting enterprise e-commerce applications.",
  'My professional journey has focused on maintaining application stability, monitoring production environments, investigating critical incidents, and ensuring seamless business operations.',
  'Working with distributed applications and production infrastructure has developed my interest in Site Reliability Engineering and DevOps.',
  "I'm continuously strengthening my technical skills in Linux, Docker, Kubernetes, AWS, CI/CD, automation, and infrastructure reliability.",
  'My long-term goal is to become a skilled SRE / DevOps Engineer who builds scalable, automated, and resilient systems.',
];

export const focusAreas = [
  {
    icon: 'ShieldCheck',
    title: 'Production Reliability',
    text: 'Keeping customer-facing enterprise services stable: fast triage, careful restoration and steady follow-through on root causes.',
    accent: 'signal',
  },
  {
    icon: 'Radar',
    title: 'Observability & Monitoring',
    text: 'Reading the signals in metrics, logs and edge traffic with Datadog, Splunk and Akamai to catch degradation before users do.',
    accent: 'secure',
  },
  {
    icon: 'Cloud',
    title: 'Cloud & DevOps Engineering',
    text: 'Building hands-on depth in Linux, Docker, Kubernetes, AWS and CI/CD to automate and scale reliable systems.',
    accent: 'steel',
  },
];

export const experience = {
  company: 'Tata Consultancy Services (TCS)',
  role: 'Application Support & Maintenance Engineer',
  duration: 'October 2023 – Present',
  client: 'Grainger.com – Enterprise E-commerce Platform',
  summary:
    'Responsible for enterprise application production support, monitoring, troubleshooting, incident management, and service restoration across distributed application environments.',
  tools: ['Datadog', 'Splunk', 'Akamai', 'Linux', 'Kubernetes', 'ServiceNow', 'Jira'],
  responsibilities: [
    {
      icon: 'Activity',
      title: 'Production Monitoring',
      points: [
        'Monitor application and infrastructure health.',
        'Track real-time telemetry and production metrics.',
        'Maintain service availability targets.',
      ],
    },
    {
      icon: 'Siren',
      title: 'Incident Management',
      points: [
        'Investigate critical application disruptions.',
        'Troubleshoot HTTP 4xx and 5xx errors.',
        'Analyze 503 errors and service degradation.',
        'Perform incident triage and root-cause analysis.',
      ],
    },
    {
      icon: 'Eye',
      title: 'Observability',
      points: [
        'Use Datadog dashboards for infrastructure monitoring.',
        'Investigate application logs using Splunk.',
        'Monitor traffic and CDN behavior using Akamai.',
      ],
    },
    {
      icon: 'Server',
      title: 'Infrastructure Troubleshooting',
      points: [
        'Investigate container pod restarts.',
        'Analyze Linux server logs.',
        'Identify network latency and resource bottlenecks.',
      ],
    },
    {
      icon: 'Lock',
      title: 'Security & Traffic Analysis',
      points: [
        'Identify suspicious web traffic and rogue scrapers.',
        'Coordinate with enterprise security teams.',
      ],
    },
    {
      icon: 'Timer',
      title: 'Batch Processing',
      points: [
        'Monitor scheduled batch jobs and cron routines.',
        'Ensure asynchronous workflows execute successfully.',
      ],
    },
    {
      icon: 'Users',
      title: 'Cross-functional Collaboration',
      points: ['Collaborate with development, QA, infrastructure, and security teams.'],
    },
  ],
};

/** icon keys map to components in components/TechIcon.jsx */
export const skillCategories = [
  {
    id: 'observability',
    label: 'Observability & Monitoring',
    short: 'Observability',
    icon: 'Radar',
    blurb: 'Daily tooling in production support — the signals I read to keep services healthy.',
    skills: [
      { name: 'Datadog', icon: 'datadog' },
      { name: 'Splunk', icon: 'splunk' },
      { name: 'Akamai CDN', icon: 'akamai' },
      { name: 'Metrics, Logs & Traces', icon: 'ChartLine' },
      { name: 'Alert Rules', icon: 'Siren' },
      { name: 'Custom Dashboards', icon: 'Gauge' },
    ],
  },
  {
    id: 'sre',
    label: 'SRE & Incident Management',
    short: 'SRE',
    icon: 'ShieldCheck',
    blurb: 'Reliability concepts and the incident lifecycle that shape how I approach production issues.',
    skills: [
      { name: 'SLIs', icon: 'Target' },
      { name: 'SLOs', icon: 'Gauge' },
      { name: 'SLAs', icon: 'FileText' },
      { name: 'Error Budgets', icon: 'Activity' },
      { name: 'Incident Lifecycle', icon: 'Workflow' },
      { name: 'Root Cause Analysis', icon: 'Bug' },
      { name: 'Blameless Postmortems', icon: 'ScrollText' },
    ],
  },
  {
    id: 'containers',
    label: 'Containerization & Orchestration',
    short: 'Containers',
    icon: 'Boxes',
    blurb: 'Containers and orchestration — from building images to debugging restarting pods.',
    skills: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Image Building', icon: 'Layers' },
      { name: 'Container Lifecycle', icon: 'Container' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Pods', icon: 'Boxes' },
      { name: 'Deployments', icon: 'Rocket' },
      { name: 'Services', icon: 'Network' },
      { name: 'Scaling', icon: 'Layers' },
      { name: 'Troubleshooting', icon: 'Wrench' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & CI/CD',
    short: 'Cloud & CI/CD',
    icon: 'Cloud',
    blurb: 'Core AWS building blocks and the automation that ships code safely.',
    skills: [
      { name: 'AWS EC2', icon: 'aws' },
      { name: 'AWS S3', icon: 'aws' },
      { name: 'AWS IAM', icon: 'aws' },
      { name: 'AWS CloudWatch', icon: 'aws' },
      { name: 'CI/CD Pipelines', icon: 'GitBranch' },
      { name: 'Deployment Automation', icon: 'Workflow' },
    ],
  },
  {
    id: 'os',
    label: 'Operating Systems & Scripting',
    short: 'OS & Scripting',
    icon: 'Terminal',
    blurb: 'The command line where most investigations start and end.',
    skills: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Ubuntu', icon: 'ubuntu' },
      { name: 'Kali Linux', icon: 'kali' },
      { name: 'Bash', icon: 'bash' },
      { name: 'Python', icon: 'python' },
      { name: 'Windows 10/11', icon: 'windows' },
    ],
  },
  {
    id: 'web',
    label: 'Web Technologies',
    short: 'Web',
    icon: 'Globe',
    blurb: 'Understanding the protocol and the page — essential for reading 4xx/5xx behaviour.',
    skills: [
      { name: 'HTTP/HTTPS', icon: 'Globe' },
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise Tools',
    short: 'Enterprise',
    icon: 'Briefcase',
    blurb: 'Ticketing, tracking and collaboration across enterprise teams.',
    skills: [
      { name: 'ServiceNow', icon: 'Workflow' },
      { name: 'Jira', icon: 'jira' },
      { name: 'Git', icon: 'git' },
      { name: 'Microsoft Office', icon: 'microsoft' },
    ],
  },
];

/**
 * Status values: 'practicing' | 'learning' | 'exploring'
 * Update these honestly as your skills progress.
 */
export const journey = [
  { step: '01', title: 'Linux & System Administration', status: 'practicing', icon: 'Terminal', text: 'Server logs, processes, permissions and shell workflows — used regularly while troubleshooting production.', tags: ['Linux', 'Ubuntu', 'Bash'] },
  { step: '02', title: 'Git & Version Control', status: 'practicing', icon: 'GitBranch', text: 'Branching, commits and collaboration workflows as the foundation for automation.', tags: ['Git', 'GitHub'] },
  { step: '03', title: 'Docker & Containerization', status: 'learning', icon: 'Container', text: 'Building images, managing container lifecycle and packaging applications reproducibly.', tags: ['Dockerfile', 'Images', 'Compose'] },
  { step: '04', title: 'Kubernetes & Orchestration', status: 'learning', icon: 'Boxes', text: 'Pods, deployments, services and scaling — building on real-world pod-restart investigations.', tags: ['Pods', 'Deployments', 'kubectl'] },
  { step: '05', title: 'AWS & Cloud Infrastructure', status: 'learning', icon: 'Cloud', text: 'EC2, S3, IAM and CloudWatch — the core building blocks of cloud infrastructure.', tags: ['EC2', 'S3', 'IAM', 'CloudWatch'] },
  { step: '06', title: 'CI/CD & Automation', status: 'exploring', icon: 'Workflow', text: 'Automated build, test and deploy pipelines that remove manual toil.', tags: ['Pipelines', 'GitHub Actions'] },
  { step: '07', title: 'Infrastructure as Code', status: 'exploring', icon: 'FileCode2', text: 'Declarative, version-controlled infrastructure for repeatable environments.', tags: ['Terraform', 'IaC'] },
  { step: '08', title: 'Advanced SRE Practices', status: 'exploring', icon: 'ShieldCheck', text: 'SLO-driven operations, error budgets, chaos thinking and toil reduction at scale.', tags: ['SLOs', 'Error Budgets', 'Toil'] },
];

export const statusMeta = {
  practicing: { label: 'Currently Practicing', color: '#2EE59D' },
  learning: { label: 'Learning', color: '#FFB300' },
  exploring: { label: 'Exploring', color: '#7FA6C9' },
};

/**
 * Projects are LEARNING LABS / CONCEPTS until real repositories exist.
 * When you publish one, set `status: 'live'` and fill `github` / `demo`.
 */
export const projects = [
  {
    id: 'docker-node',
    title: 'Dockerized Node.js Application',
    status: 'concept',
    visual: 'docker',
    description: 'Containerize a Node.js application end to end and document a clean, repeatable deployment process.',
    points: ['Containerize a Node.js application.', 'Configure Docker images and containers.', 'Document the deployment process.'],
    tech: ['Node.js', 'Docker', 'Linux', 'Bash'],
    github: null,
    demo: null,
  },
  {
    id: 'k8s-lab',
    title: 'Kubernetes Deployment Lab',
    status: 'concept',
    visual: 'k8s',
    description: 'A hands-on lab for running workloads on Kubernetes — and deliberately breaking them to practice recovery.',
    points: ['Deploy applications using Kubernetes.', 'Configure pods, services, and deployments.', 'Practice scaling and troubleshooting.'],
    tech: ['Kubernetes', 'kubectl', 'Docker', 'YAML'],
    github: null,
    demo: null,
  },
  {
    id: 'aws-infra',
    title: 'AWS Cloud Infrastructure',
    status: 'concept',
    visual: 'aws',
    description: 'Explore core AWS services by deploying a sample application and wiring up monitoring.',
    points: ['Explore EC2, S3, IAM, and CloudWatch.', 'Deploy and monitor a sample application.'],
    tech: ['AWS EC2', 'S3', 'IAM', 'CloudWatch'],
    github: null,
    demo: null,
  },
  {
    id: 'cicd',
    title: 'CI/CD Automation Pipeline',
    status: 'concept',
    visual: 'pipeline',
    description: 'Build an automated workflow that takes code from commit to deployment without manual steps.',
    points: ['Build an automated CI/CD workflow.', 'Integrate Git and deployment automation.'],
    tech: ['Git', 'GitHub Actions', 'Docker', 'Bash'],
    github: null,
    demo: null,
  },
];

export const education = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Engineering',
  university: 'Sant Gadge Baba Amravati University',
  duration: '2020 – 2023',
  score: 91.84,
};

export const marqueeTools = [
  'datadog', 'splunk', 'akamai', 'docker', 'kubernetes', 'aws', 'linux', 'bash', 'python', 'git', 'jira', 'ubuntu',
];

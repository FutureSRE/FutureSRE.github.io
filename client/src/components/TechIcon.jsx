import { memo } from 'react';
import {
  SiDatadog, SiSplunk, SiAkamai, SiDocker, SiKubernetes, SiLinux, SiUbuntu, SiKalilinux,
  SiGnubash, SiPython, SiHtml5, SiCss, SiJavascript, SiJira, SiGit,
} from 'react-icons/si';
import { FaAws, FaWindows, FaMicrosoft } from 'react-icons/fa6';
import {
  Activity, Box, Boxes, Briefcase, Bug, ChartLine, CircleDot, Cloud, Container, Eye, FileCode2, FileText, Gauge, GitBranch, Globe, GraduationCap, Layers, Lock, Network, Radar, Rocket, ScrollText, Server, ShieldCheck, Siren, Target, Terminal, Timer, Users, Workflow, Wrench,
} from 'lucide-react';

// Explicit map keeps the bundle small (no `import *`). Add icons here when needed.
const Lucide = { Activity, Box, Boxes, Briefcase, Bug, ChartLine, CircleDot, Cloud, Container, Eye, FileCode2, FileText, Gauge, GitBranch, Globe, GraduationCap, Layers, Lock, Network, Radar, Rocket, ScrollText, Server, ShieldCheck, Siren, Target, Terminal, Timer, Users, Workflow, Wrench };

const brand = {
  datadog: { C: SiDatadog, color: '#A272F7', label: 'Datadog' },
  splunk: { C: SiSplunk, color: '#7CD836', label: 'Splunk' },
  akamai: { C: SiAkamai, color: '#2D9CDB', label: 'Akamai' },
  docker: { C: SiDocker, color: '#2496ED', label: 'Docker' },
  kubernetes: { C: SiKubernetes, color: '#4C8BF5', label: 'Kubernetes' },
  aws: { C: FaAws, color: '#FF9900', label: 'AWS' },
  linux: { C: SiLinux, color: '#F5F7FA', label: 'Linux' },
  ubuntu: { C: SiUbuntu, color: '#E95420', label: 'Ubuntu' },
  kali: { C: SiKalilinux, color: '#557C94', label: 'Kali Linux' },
  bash: { C: SiGnubash, color: '#A3FF12', label: 'Bash' },
  python: { C: SiPython, color: '#FFD43B', label: 'Python' },
  windows: { C: FaWindows, color: '#00A4EF', label: 'Windows' },
  html: { C: SiHtml5, color: '#E34F26', label: 'HTML5' },
  css: { C: SiCss, color: '#2965F1', label: 'CSS' },
  javascript: { C: SiJavascript, color: '#F7DF1E', label: 'JavaScript' },
  jira: { C: SiJira, color: '#2684FF', label: 'Jira' },
  git: { C: SiGit, color: '#F05032', label: 'Git' },
  microsoft: { C: FaMicrosoft, color: '#00A4EF', label: 'Microsoft' },
};

export const brandMeta = brand;

/** Renders a brand icon (by key) or any lucide icon (by PascalCase name). */
function TechIcon({ name, size = 18, className = '', colored = true, ...rest }) {
  const b = brand[name];
  if (b) {
    const C = b.C;
    return <C size={size} className={className} style={colored ? { color: b.color } : undefined} aria-hidden="true" {...rest} />;
  }
  const L = Lucide[name] || Lucide.CircleDot;
  return <L size={size} className={className} aria-hidden="true" strokeWidth={1.75} {...rest} />;
}

export default memo(TechIcon);

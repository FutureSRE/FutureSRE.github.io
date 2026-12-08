import { memo } from 'react';
import {
  BriefcaseBusiness, LifeBuoy, ShieldCheck, Clock3, Gauge, Cloud, Activity, Siren, MonitorCheck, Container,
  ShieldAlert, Timer, Users, Boxes, SquareTerminal, Network, Eye, Radar, Search, RotateCcw, TrendingUp, GraduationCap, CircleDot,
} from 'lucide-react';

// Explicit map keeps the bundle small. Add icons here when the data files need new ones.
const map = {
  BriefcaseBusiness, LifeBuoy, ShieldCheck, Clock3, Gauge, Cloud, Activity, Siren, MonitorCheck, Container,
  ShieldAlert, Timer, Users, Boxes, SquareTerminal, Network, Eye, Radar, Search, RotateCcw, TrendingUp, GraduationCap,
};

function Icon({ name, size = 20, className = '', strokeWidth = 1.5 }) {
  const C = map[name] || CircleDot;
  return <C size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
export default memo(Icon);

import { Mail, ArrowUp } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { profile, navLinks } from '../data/profile';
import StatusDot from './StatusDot';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-void-950">
      <div className="hazard h-1 opacity-70" />
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-display text-xl font-bold uppercase text-fg">
              Designed &amp; Engineered by <span className="text-signal">{profile.name}</span>
            </p>
            <p className="mt-2 text-fg-mute">Building Reliability, One System at a Time.</p>
            <div className="mt-6 flex gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-11 w-11 place-items-center border border-line-strong text-fg-mute transition hover:border-signal hover:text-signal"><FaLinkedinIn size={17} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Send email" className="grid h-11 w-11 place-items-center border border-line-strong text-fg-mute transition hover:border-signal hover:text-signal"><Mail size={17} /></a>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3">
            {navLinks.map((l) => <a key={l.id} href={`#${l.id}`} className="py-1 font-mono text-[12px] uppercase tracking-wider text-fg-mute transition hover:text-signal">{l.label}</a>)}
          </nav>
        </div>
        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="inline-flex items-center gap-2"><StatusDot size={6} /> Status: operational</span>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-signal"><ArrowUp size={13} /> Back to top</a>
        </div>
      </div>
    </footer>
  );
}

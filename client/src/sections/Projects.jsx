import { motion } from 'framer-motion';
import { ExternalLink, FlaskConical, Info, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import TechIcon from '../components/TechIcon';
import { projects } from '../data/profile';
import { scaleIn, stagger, viewport, EASE } from '../animations/variants';

const show = { initial: { opacity: 0, y: 8 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

function DockerVisual() {
  const lines = [['FROM', ' node:20-alpine'], ['WORKDIR', ' /app'], ['COPY', ' package*.json ./'], ['RUN', ' npm ci --omit=dev'], ['COPY', ' . .'], ['USER', ' node'], ['HEALTHCHECK', ' CMD wget -qO- :3000/health'], ['CMD', ' ["node","server.js"]']];
  return (
    <div className="relative h-full overflow-hidden p-5 pt-12 font-mono text-[11px] leading-[1.6] sm:pt-5 sm:text-[11.5px]">
      {lines.map(([k, v], i) => (
        <motion.p key={i} {...show} transition={{ delay: 0.15 + i * 0.06 }} className="whitespace-nowrap">
          <span className="mr-3 inline-block w-4 text-right text-fg-dim/60">{i + 1}</span><span className="text-signal">{k}</span><span className="text-fg-mute">{v}</span>
        </motion.p>
      ))}
      <TechIcon name="docker" size={100} colored={false} className="absolute -bottom-3 -right-2 text-fg opacity-[0.06]" />
    </div>
  );
}

function K8sVisual() {
  return (
    <div className="relative grid h-full place-items-center p-5">
      <div className="w-full max-w-[300px] border border-line-strong bg-void-900 p-3">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-signal">deploy/web · replicas 3/3</p>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div key={i} initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 200 }} className="border border-line p-2 text-center">
              <TechIcon name="Box" size={17} className="mx-auto text-steel" />
              <p className="mt-1 font-mono text-[9px] text-fg-mute">pod-{i + 1}</p>
              <p className="font-mono text-[9px] uppercase text-secure">running</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-2 border border-dashed border-steel/50 px-2 py-1.5 text-center font-mono text-[10px] text-steel">svc/web · ClusterIP :80</div>
      </div>
      <TechIcon name="kubernetes" size={100} colored={false} className="absolute -bottom-3 -right-2 text-fg opacity-[0.06]" />
    </div>
  );
}

function AwsVisual() {
  const boxes = [['IAM', 'least-privilege roles'], ['EC2', 'app host'], ['S3', 'static assets'], ['CloudWatch', 'metrics & alarms']];
  return (
    <div className="relative grid h-full place-items-center p-5">
      <div className="grid w-full max-w-[320px] grid-cols-2 gap-2">
        {boxes.map(([k, d], i) => (
          <motion.div key={k} {...show} transition={{ delay: 0.15 + i * 0.1 }} className="border border-line-strong bg-void-900 px-3 py-2.5">
            <p className="font-mono text-[12px] font-semibold text-signal">{k}</p>
            <p className="font-mono text-[10px] text-fg-dim">{d}</p>
          </motion.div>
        ))}
      </div>
      <TechIcon name="aws" size={100} colored={false} className="absolute -bottom-5 -right-2 text-fg opacity-[0.06]" />
    </div>
  );
}

function PipelineVisual() {
  const stages = ['commit', 'build', 'test', 'scan', 'deploy'];
  return (
    <div className="relative grid h-full place-items-center p-5">
      <div className="w-full max-w-[340px]">
        <div className="relative flex items-center justify-between">
          <div className="absolute inset-x-3 top-1/2 h-[2px] -translate-y-1/2 bg-line" />
          <motion.div className="absolute left-3 top-1/2 h-[2px] -translate-y-1/2 bg-secure" initial={{ width: 0 }} whileInView={{ width: 'calc(100% - 24px)' }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE, delay: 0.2 }} />
          {stages.map((s, i) => (
            <motion.span key={s} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.3, type: 'spring' }} className="relative z-10 grid h-7 w-7 place-items-center border border-secure bg-void text-secure">
              <Check size={14} />
            </motion.span>
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9.5px] uppercase text-fg-mute">{stages.map((s) => <span key={s} className="w-7 text-center">{s}</span>)}</div>
        <p className="mt-5 font-mono text-[11px] text-fg-dim"><span className="text-secure">■</span> pipeline · concept flow</p>
      </div>
    </div>
  );
}

const visuals = { docker: DockerVisual, k8s: K8sVisual, aws: AwsVisual, pipeline: PipelineVisual };

function LinkButton({ href, icon: Icon, children, disabledLabel }) {
  if (!href) {
    return <span aria-disabled="true" title="Will be published when the lab is complete" className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-2 border border-dashed border-line-strong px-3 py-2 font-mono text-[11.5px] uppercase text-fg-dim"><Icon size={14} /> {disabledLabel}</span>;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center gap-2 border border-line-strong px-3 py-2 font-mono text-[11.5px] uppercase text-fg transition hover:border-signal hover:text-signal"><Icon size={14} /> {children}</a>;
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading id="projects-title" index="06" label="Projects & field labs" title="Building Beyond the" highlight="Basics."
          description="Hands-on labs that turn concepts into practice. They're marked as concepts until the repositories are published." />
        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport} className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => {
            const Visual = visuals[p.visual];
            return (
              <motion.article key={p.id} variants={scaleIn} custom={i} className="h-full">
                <TiltCard max={3} className="hud panel flex h-full flex-col">
                  <div className="relative h-52 overflow-hidden border-b border-line bg-void-950 sm:h-56">
                    <div aria-hidden="true" className="absolute inset-0 grid-bg [background-size:24px_24px]" />
                    <Visual />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 border border-signal/50 bg-void-950/90 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-signal"><FlaskConical size={11} /> Field lab · concept</span>
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
                    <p className="label">LAB-0{i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold uppercase text-fg sm:text-2xl">{p.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-fg-mute">{p.description}</p>
                    <ul className="mt-4 space-y-1.5">{p.points.map((pt) => <li key={pt} className="flex gap-2.5 text-[14px] text-fg-mute"><span className="font-mono text-signal">›</span>{pt}</li>)}</ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-6">
                      <LinkButton href={p.github} icon={FaGithub} disabledLabel="Repo · soon">GitHub</LinkButton>
                      <LinkButton href={p.demo} icon={ExternalLink} disabledLabel="Demo · when ready">Live demo</LinkButton>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </motion.div>
        <p className="mt-6 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-fg-dim">
          <Info size={13} className="mt-0.5 shrink-0 text-signal" /> These are planned / in-progress learning labs. Repository and demo links will be added as each one is completed.
        </p>
      </div>
    </section>
  );
}

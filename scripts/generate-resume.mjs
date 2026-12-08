/**
 * Generates client/public/Shyam_Wasankar_Resume.pdf from the portfolio content.
 * Replace the output file with your own resume PDF at any time (keep the same name).
 */
import PDFDocument from 'pdfkit';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(__dirname, '../client/public/Shyam_Wasankar_Resume.pdf');

const C = { ink: '#0F172A', muted: '#475569', accent: '#0891B2', line: '#CBD5E1' };
const doc = new PDFDocument({ size: 'A4', margins: { top: 48, bottom: 48, left: 54, right: 54 }, info: { Title: 'Shyam Rajendra Wasankar – Resume', Author: 'Shyam Rajendra Wasankar' } });
doc.pipe(fs.createWriteStream(out));
const W = doc.page.width - 108;

const heading = (t) => {
  doc.moveDown(0.8).fillColor(C.accent).font('Helvetica-Bold').fontSize(10.5).text(t.toUpperCase(), { characterSpacing: 1.2 });
  const y = doc.y + 3;
  doc.moveTo(54, y).lineTo(54 + W, y).lineWidth(0.6).strokeColor(C.line).stroke();
  doc.moveDown(0.6);
};
const bullet = (t) => {
  doc.fillColor(C.ink).font('Helvetica').fontSize(9.8).text(`•  ${t}`, { indent: 8, paragraphGap: 2.5, lineGap: 1 });
};

doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(22).text('SHYAM RAJENDRA WASANKAR');
doc.fillColor(C.accent).font('Helvetica').fontSize(11).text('Application Support & Maintenance Engineer  |  Aspiring SRE & DevOps Engineer');
doc.moveDown(0.4).fillColor(C.muted).fontSize(8.6)
  .text('Buldhana / Pune, Maharashtra, India   ·   +91 9503872129   ·   shyam.wasankar2602@gmail.com   ·   linkedin.com/in/shyam-wasankar');

heading('Summary');
doc.fillColor(C.ink).font('Helvetica').fontSize(9.8).text(
  'Application Support & Maintenance Engineer at Tata Consultancy Services supporting the Grainger.com enterprise e-commerce platform since October 2023. Focused on production monitoring, incident management, observability and service restoration across distributed application environments, and actively building skills in Linux, Docker, Kubernetes, AWS and CI/CD on the path to Site Reliability Engineering and DevOps.',
  { lineGap: 1.5 },
);

heading('Experience');
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11).text('Application Support & Maintenance Engineer', { continued: true })
  .font('Helvetica').fillColor(C.muted).fontSize(9.5).text('   October 2023 – Present', { align: 'right' });
doc.fillColor(C.accent).font('Helvetica').fontSize(10).text('Tata Consultancy Services (TCS)  ·  Client: Grainger.com – Enterprise E-commerce Platform');
doc.moveDown(0.4);
[
  'Monitor application and infrastructure health, track production metrics and help maintain service availability targets.',
  'Investigate critical application disruptions; troubleshoot HTTP 4xx/5xx errors, analyze 503s and service degradation; perform incident triage and root-cause analysis.',
  'Use Datadog dashboards for infrastructure monitoring, Splunk for log investigation and Akamai for traffic and CDN behavior.',
  'Investigate container pod restarts, analyze Linux server logs, and identify network latency and resource bottlenecks.',
  'Identify suspicious web traffic and rogue scrapers; coordinate with enterprise security teams.',
  'Monitor scheduled batch jobs and cron routines to ensure asynchronous workflows execute successfully.',
  'Collaborate with development, QA, infrastructure and security teams.',
].forEach(bullet);

heading('Technical Skills');
[
  ['Observability & Monitoring', 'Datadog, Splunk, Akamai CDN, Metrics/Logs/Traces, Alert Rules, Custom Dashboards'],
  ['SRE & Incident Management', 'SLIs, SLOs, SLAs, Error Budgets, Incident Lifecycle, Root Cause Analysis, Blameless Postmortems'],
  ['Containers & Orchestration', 'Docker, Image Building, Container Lifecycle, Kubernetes (Pods, Deployments, Services, Scaling, Troubleshooting)'],
  ['Cloud & CI/CD', 'AWS EC2, S3, IAM, CloudWatch, CI/CD Pipelines, Deployment Automation'],
  ['OS & Scripting', 'Linux, Ubuntu, Kali Linux, Bash, Python, Windows 10/11'],
  ['Web & Tools', 'HTTP/HTTPS, HTML, CSS, JavaScript, ServiceNow, Jira, Git, Microsoft Office'],
].forEach(([k, v]) => {
  doc.font('Helvetica-Bold').fillColor(C.ink).fontSize(9.8).text(`${k}: `, { continued: true }).font('Helvetica').fillColor(C.muted).text(v, { paragraphGap: 3 });
});

heading('Education');
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Bachelor of Engineering – Computer Science and Engineering', { continued: true })
  .font('Helvetica').fillColor(C.muted).fontSize(9.5).text('   2020 – 2023', { align: 'right' });
doc.fillColor(C.muted).font('Helvetica').fontSize(9.8).text('Sant Gadge Baba Amravati University  ·  Score: 91.84%');

heading('Current Learning Focus');
doc.fillColor(C.ink).font('Helvetica').fontSize(9.8).text('Practicing: Linux & System Administration, Git.   Learning: Docker, Kubernetes, AWS.   Exploring: CI/CD, Infrastructure as Code, advanced SRE practices.', { lineGap: 1.5 });

doc.end();
console.log('Resume written to', out);

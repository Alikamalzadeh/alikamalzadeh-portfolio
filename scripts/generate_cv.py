#!/usr/bin/env python3
"""
Generates bilingual (Persian RTL & English LTR) ATS-compliant 2026/2027 executive PDF resumes
for Ali Kamalzadeh using Playwright Chromium so text is 100% vector, selectable, searchable,
and all links are clickable.
"""

from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "cv"
PREVIEW_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/d00ebb0e-35ae-4d8e-8295-f57c9eeec919/scratch/cv_previews"
)

COMMON_CSS = """
@page {
  size: A4;
  margin: 10.5mm 12.5mm 10.5mm 12.5mm;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html, body {
  background: #ffffff;
  color: #0f172a;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
a {
  color: #0f766e;
  text-decoration: none;
}
.doc {
  width: 100%;
}
.header {
  border-top: 3.5px solid #0f766e;
  padding-top: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 9px;
}
.header-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.name {
  font-size: 19pt;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.edition-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 7.2pt;
  font-weight: 600;
  color: #0f766e;
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  padding: 2px 7px;
  border-radius: 4px;
  direction: ltr;
  unicode-bidi: isolate;
}
.headline {
  font-size: 10.2pt;
  font-weight: 700;
  color: #0369a1;
  margin-top: 2px;
  line-height: 1.32;
}
.collab-line {
  font-size: 8.3pt;
  color: #475569;
  margin-top: 2px;
}
.contact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 3px 11px;
  margin-top: 6px;
  font-size: 8.1pt;
  color: #1e293b;
  line-height: 1.4;
}
.contact-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.contact-label {
  color: #64748b;
  font-weight: 600;
}
.ltr {
  direction: ltr;
  unicode-bidi: isolate;
  font-family: 'Inter', 'JetBrains Mono', sans-serif;
}
.mono {
  font-family: 'JetBrains Mono', monospace;
  direction: ltr;
  unicode-bidi: isolate;
}
.section {
  margin-bottom: 8.5px;
}
.section-title {
  font-size: 9.5pt;
  font-weight: 800;
  color: #0f172a;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding-bottom: 2.5px;
  margin-bottom: 5px;
  border-bottom: 1.5px solid #0f766e;
  break-after: avoid;
  page-break-after: avoid;
}
.fa-body .section-title {
  text-transform: none;
  letter-spacing: 0;
  font-size: 9.8pt;
}
.summary-text {
  font-size: 8.55pt;
  line-height: 1.48;
  color: #1e293b;
  text-align: justify;
}
.metrics-strip {
  display: flex;
  gap: 7px;
  margin-top: 6px;
  break-inside: avoid;
}
.metric-box {
  flex: 1;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 5px;
  padding: 4.5px 8px;
}
.metric-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9pt;
  font-weight: 700;
  color: #0f766e;
  direction: ltr;
  unicode-bidi: isolate;
}
.metric-lbl {
  font-size: 7.45pt;
  color: #475569;
  margin-top: 1px;
  line-height: 1.28;
}
.skills-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.skill-row {
  font-size: 8.2pt;
  line-height: 1.42;
  color: #1e293b;
}
.skill-cat {
  font-weight: 700;
  color: #0f172a;
}
.entry {
  margin-bottom: 7px;
  break-inside: avoid;
  page-break-inside: avoid;
}
.entry:last-child {
  margin-bottom: 0;
}
.entry-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.entry-role {
  font-size: 9.15pt;
  font-weight: 700;
  color: #0f172a;
}
.entry-date {
  font-size: 7.9pt;
  font-weight: 600;
  color: #0369a1;
  white-space: nowrap;
}
.entry-org {
  font-size: 8.35pt;
  font-weight: 600;
  color: #334155;
  margin-top: 0.5px;
}
.entry-summary {
  font-size: 8.15pt;
  color: #334155;
  margin-top: 2px;
  line-height: 1.42;
}
.bullets {
  margin-top: 2.5px;
  padding-inline-start: 14px;
}
.bullets li {
  font-size: 8.15pt;
  line-height: 1.42;
  color: #1e293b;
  margin-bottom: 2px;
}
.bullets li:last-child {
  margin-bottom: 0;
}
.arch-item {
  border-inline-start: 2.5px solid #0284c7;
  padding-inline-start: 8px;
  margin-bottom: 5.5px;
  break-inside: avoid;
  page-break-inside: avoid;
}
.arch-item:last-child {
  margin-bottom: 0;
}
.arch-title {
  font-size: 8.65pt;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.35;
}
.arch-desc {
  font-size: 8.1pt;
  color: #1e293b;
  line-height: 1.42;
  margin-top: 1.5px;
}
.arch-outcome {
  font-size: 7.95pt;
  color: #0f766e;
  font-weight: 600;
  margin-top: 1.5px;
  line-height: 1.35;
}
.cert-list {
  display: flex;
  flex-direction: column;
  gap: 2.5px;
}
.cert-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  font-size: 8.15pt;
  line-height: 1.38;
  color: #1e293b;
  break-inside: avoid;
}
.cert-title {
  font-weight: 700;
  color: #0f172a;
}
.cert-provider {
  color: #475569;
  font-weight: 500;
}
.cert-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 7.6pt;
  font-weight: 600;
  color: #0f766e;
  white-space: nowrap;
  direction: ltr;
  unicode-bidi: isolate;
}
.edu-projects {
  margin-top: 2.5px;
  padding-inline-start: 14px;
}
.edu-projects li {
  font-size: 8.1pt;
  line-height: 1.42;
  color: #1e293b;
  margin-bottom: 1.5px;
}
.lang-line {
  font-size: 8.15pt;
  color: #1e293b;
  line-height: 1.46;
}
.footer-note {
  margin-top: 8px;
  padding-top: 5px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  font-size: 7.3pt;
  color: #64748b;
}
"""


def build_en_html() -> str:
    return f"""<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <title>Ali Kamalzadeh - Senior Infrastructure, Virtualization &amp; Enterprise Observability Engineer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    {COMMON_CSS}
    body {{
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
    }}
  </style>
</head>
<body>
  <main class="doc">
    <header class="header">
      <div class="header-top">
        <h1 class="name">ALI KAMALZADEH</h1>
        <span class="edition-tag">ATS-COMPLIANT EXECUTIVE CV // 2027</span>
      </div>
      <div class="headline">Senior Infrastructure, Virtualization &amp; Enterprise Observability Engineer</div>
      <div class="collab-line">Remote Collaboration • Enterprise Infrastructure Advisory • High-Availability Datacenter &amp; NOC Operations</div>
      <div class="contact-row">
        <span class="contact-item"><span class="contact-label">Phone:</span> <a class="ltr" href="tel:+989156277919">+98 915 627 7919</a></span>
        <span class="contact-item"><span class="contact-label">Email:</span> <a class="ltr" href="mailto:alikamalzadeh.ir@gmail.com">alikamalzadeh.ir@gmail.com</a></span>
        <span class="contact-item"><span class="contact-label">Alt Email:</span> <a class="ltr" href="mailto:alikamalzadeh.sky@gmail.com">alikamalzadeh.sky@gmail.com</a></span>
        <span class="contact-item"><span class="contact-label">Portfolio:</span> <a class="ltr" href="https://alikamalzadeh.ir/en/">alikamalzadeh.ir</a></span>
        <span class="contact-item"><span class="contact-label">LinkedIn:</span> <a class="ltr" href="https://www.linkedin.com/in/ali-kamalzadeh-14874b334/">linkedin.com/in/ali-kamalzadeh-14874b334</a></span>
        <span class="contact-item"><span class="contact-label">GitHub:</span> <a class="ltr" href="https://github.com/Alikamalzadeh">github.com/Alikamalzadeh</a></span>
        <span class="contact-item"><span class="contact-label">Telegram:</span> <a class="ltr" href="https://t.me/Alikamalzadeh75">@Alikamalzadeh75</a></span>
      </div>
    </header>

    <section class="section">
      <h2 class="section-title">Executive Summary</h2>
      <p class="summary-text">
        Senior Infrastructure, Virtualization, and Enterprise Observability Engineer with <strong>10+ years of end-to-end IT and technology experience</strong>—including 3+ years operating mission-critical, high-availability production infrastructure at Skyroom. Proven track record architecting and governing full-stack enterprise environments spanning physical datacenter compute, VMware virtualization clusters, resilient storage and immutable disaster recovery, perimeter network security, 24/7 Network Operations Center (NOC) telemetry pipelines, and automated Infrastructure as Code (IaC) workflows. Combines a software engineering foundation with hands-on operational discipline to eliminate single points of failure (Zero-SPOF), compress Mean Time to Detect/Recover (MTTD/MTTR), and sustain <strong>99.98% enterprise SLA compliance</strong>.
      </p>
      <div class="metrics-strip">
        <div class="metric-box">
          <div class="metric-val">10+ Years</div>
          <div class="metric-lbl">End-to-End IT, Network &amp; Enterprise Infrastructure</div>
        </div>
        <div class="metric-box">
          <div class="metric-val">99.98% SLA</div>
          <div class="metric-lbl">Production Availability &amp; Zero-SPOF Operations</div>
        </div>
        <div class="metric-box">
          <div class="metric-val">Zero-Drop</div>
          <div class="metric-lbl">Kafka-Buffered Log Pipelines &amp; Git-Synced IaC</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Core Competencies &amp; Technical Stack</h2>
      <div class="skills-list">
        <div class="skill-row"><span class="skill-cat">Observability, Monitoring &amp; NOC:</span> Full-Stack Observability, Zabbix Enterprise, Prometheus, Alertmanager, Grafana, ELK Stack (Elasticsearch, Logstash, Kibana), Apache Kafka (Log Ingestion Buffering), Dashboard-as-Code (Kibana Saved Objects API &amp; NDJSON/Git), HPE iLO Telemetry, 24/7 Incident Management, MTTR / MTTD Reduction.</div>
        <div class="skill-row"><span class="skill-cat">Virtualization, Compute &amp; Datacenter:</span> VMware vSphere (vCenter Server, ESXi), VMware vSAN, High Availability (HA) &amp; DRS Clusters, vMotion, HPE ProLiant Servers (Gen9 / Gen10), HPE iLO RESTful API, RAID Storage Controllers, Capacity Planning, Zero-Downtime Hardware Maintenance.</div>
        <div class="skill-row"><span class="skill-cat">Storage, Backup &amp; Disaster Recovery:</span> Veeam Backup &amp; Replication, Hardened Linux Immutable Repositories (Anti-Ransomware), Enterprise SAN/vSAN Storage Management, Zero-Downtime Major Version Migrations, RPO / RTO Optimization, Scheduled Disaster Recovery (DR) Drills.</div>
        <div class="skill-row"><span class="skill-cat">Automation, IaC &amp; Modern DevOps:</span> Terraform (vSphere Provider), Terrakube Orchestration, Ansible Playbooks, PowerShell 7, VMware PowerCLI, Bash Scripting, Docker, Kubernetes (K8s), Git, GitLab CI/CD, ArgoCD (GitOps), Immutable Infrastructure, AI for DevOps (AIOps).</div>
        <div class="skill-row"><span class="skill-cat">Networking, Firewalls &amp; Security:</span> FortiGate Next-Gen Firewalls (NGFW), Enterprise Routing &amp; Switching, VLAN Segmentation, TCP/IP Diagnostics, Isolated Syslog Collectors &amp; Security Log Parsing, OS &amp; Infrastructure Hardening (CEH), Vulnerability Assessment.</div>
        <div class="skill-row"><span class="skill-cat">Systems Ops, ITSM &amp; Engineering Base:</span> Linux &amp; Windows Server Administration, IT Service Management (ITSM), Operational Runbooks &amp; Technical Documentation, REST API Automation, C#, PHP, Laravel, MySQL.</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Professional Experience</h2>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">Senior Infrastructure, Virtualization &amp; Observability (NOC) Engineer</div>
          <div class="entry-date">Oct 2023 – Present (Full-time)</div>
        </div>
        <div class="entry-org">Mahbang Fanavari-haye Pars (Skyroom) — Enterprise Production Infrastructure &amp; NOC</div>
        <div class="entry-summary">End-to-end architecture, operation, and scaling of Skyroom's mission-critical production environment covering observability pipelines, datacenter virtualization, hardware lifecycle, storage/DR resilience, perimeter security telemetry, and IaC automation.</div>
        <ul class="bullets">
          <li>Architected and operated centralized multi-node observability ecosystems combining Zabbix Enterprise, Prometheus, Alertmanager, Grafana, and Apache Kafka-buffered ELK pipelines, eliminating log ingestion drops during peak edge traffic and curbing NOC alert fatigue.</li>
          <li>Engineered isolated Syslog Collectors for FortiGate NGFW appliances, enterprise switches, and HPE iLO controllers, and codified NOC observability using Dashboard-as-Code (Kibana Saved Objects API &amp; Git-versioned NDJSON) to remove manual drift.</li>
          <li>Administered zero-SPOF VMware vSphere (vCenter, ESXi, vSAN) HA/DRS clusters on HPE ProLiant Gen9/Gen10 servers with proactive iLO RESTful API and RAID health monitoring, sustaining <strong>99.98% enterprise SLA compliance</strong> with zero-downtime hardware maintenance.</li>
          <li>Hardened Veeam Backup &amp; Replication with ransomware-resilient immutable repositories, planned and executed zero-disruption major version upgrades preserving strict RPO/RTO targets, and operationalized recurring Disaster Recovery (DR) drills.</li>
          <li>Modernized datacenter provisioning and governance with Terraform, Terrakube, Ansible hardening playbooks, and PowerShell 7 / PowerCLI resource auditing—compressing service delivery from hours to minutes and tracking 100% of infrastructure changes in Git.</li>
        </ul>
      </article>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">IT &amp; Network Officer — Zahedan Grade-Separated Intersections Project</div>
          <div class="entry-date">Oct 2021 – Present (Full-time)</div>
        </div>
        <div class="entry-org">Nasr Institute, Mashhad — Operational &amp; Project Infrastructure</div>
        <ul class="bullets">
          <li>Directed end-to-end IT infrastructure, local/WAN network connectivity, hardware provisioning, and technical operations supporting multidisciplinary project engineering teams.</li>
          <li>Digitized, indexed, and standardized engineering records and operational documentation into structured repositories, accelerating accurate information retrieval across departments.</li>
          <li>Maintained high network reliability, preventive maintenance routines, and rapid on-site/remote troubleshooting to minimize operational interruptions.</li>
        </ul>
      </article>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">IT Infrastructure &amp; Network Specialist</div>
          <div class="entry-date">Nov 2015 – Present (Part-time)</div>
        </div>
        <div class="entry-org">Neyshabur County Bar Association — Long-Term Infrastructure &amp; ITSM</div>
        <ul class="bullets">
          <li>Provided 10+ years of continuous stewardship over core organizational servers, local area network stability, access security controls, and endpoint infrastructure.</li>
          <li>Established structured IT Service Management (ITSM), backup verification procedures, and preventive maintenance schedules ensuring reliable daily operations.</li>
          <li>Advised leadership on hardware lifecycle upgrades, security improvements, and rapid incident remediation.</li>
        </ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">Selected Production Architectures</h2>

      <div class="arch-item">
        <div class="arch-title">01. Centralized Enterprise Telemetry &amp; Zero-Drop Log Pipeline (Kafka + ELK + FortiGate + Dashboard-as-Code)</div>
        <div class="arch-desc">Replaced fragile direct syslog forwarding with durable Apache Kafka buffering ahead of Logstash/Elasticsearch, deployed isolated Syslog Collectors for FortiGate NGFW and HPE iLO telemetry, and version-controlled all Kibana dashboards as Git-managed NDJSON artifacts via Kibana Saved Objects API.</div>
        <div class="arch-outcome">Impact: Millisecond threat &amp; state visibility with zero dropped security logs at peak load and zero manual dashboard drift.</div>
      </div>

      <div class="arch-item">
        <div class="arch-title">02. Zero-SPOF Virtualization, HPE ProLiant Compute &amp; Hardened Immutable Veeam DR Architecture</div>
        <div class="arch-desc">Designed resilient VMware vSphere HA/DRS and vSAN clusters on HPE ProLiant Gen9/Gen10 nodes integrated with automated iLO/RAID telemetry; hardened Veeam Backup &amp; Replication with immutable storage repositories, zero-downtime major upgrades, and scheduled DR validation drills.</div>
        <div class="arch-outcome">Impact: 99.98% enterprise SLA compliance, ransomware-resilient recoverability, and sharply reduced MTTR for storage/VM incidents.</div>
      </div>

      <div class="arch-item">
        <div class="arch-title">03. Infrastructure Modernization with IaC &amp; Automated Datacenter Auditing (Terraform + Terrakube + Ansible + PowerCLI)</div>
        <div class="arch-desc">Modularized vSphere VM provisioning via Terraform orchestrated in Terrakube with remote state locking, enforced OS security baselines with standardized Ansible playbooks, and automated capacity &amp; orphaned-resource audits using PowerShell 7 and PowerCLI.</div>
        <div class="arch-outcome">Impact: Reduced VM &amp; service delivery from hours to minutes with 100% Git-tracked auditability and zero configuration drift.</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Certifications &amp; Completed Technical Training</h2>
      <div class="cert-list">
        <div class="cert-row">
          <div><span class="cert-title">VMware VCP-DCV Virtualization</span> <span class="cert-provider">— Data Center Virtualization (vCenter, ESXi, vSAN, HA/DRS, vMotion)</span></div>
          <span class="cert-badge">Completed • 84.7 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">Certified Ethical Hacker (CEH)</span> <span class="cert-provider">— Infrastructure &amp; Network Security, Hardening, Vulnerability Assessment</span></div>
          <span class="cert-badge">Completed • 93.75 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">CompTIA Network+ Comprehensive</span> <span class="cert-provider">— Enterprise TCP/IP, Routing &amp; Switching, VLANs, Diagnostics</span></div>
          <span class="cert-badge">Completed • 92.58 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">Complete Enterprise Zabbix Monitoring</span> <span class="cert-provider">— SNMP/IPMI/iLO Templates, Low-Noise Triggers, Escalations &amp; NOC Dashboards</span></div>
          <span class="cert-badge">Completed</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">Practical DevOps | Docker, Kubernetes, CI/CD &amp; GitOps</span> <span class="cert-provider">— SanaNetCo (Docker, K8s, GitLab CI/CD, ArgoCD)</span></div>
          <span class="cert-badge">Completed</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">AI For DevOps Engineer (AIOps)</span> <span class="cert-provider">— SanaNetCo (AI-Assisted Infrastructure Automation &amp; Log/Incident Triage)</span></div>
          <span class="cert-badge">Completed</span>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Education &amp; Academic Projects</h2>
      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">B.Sc. in Computer Engineering — Software</div>
          <div class="entry-date">Jan 2018 – Jun 2021</div>
        </div>
        <div class="entry-org">Esfarayen University of Technology</div>
        <ul class="edu-projects">
          <li><strong>University Smart-Management System:</strong> Architected a web platform automating institutional administrative workflows (PHP, Laravel, MySQL, CSS).</li>
          <li><strong>Hospital Automation System:</strong> Developed a departmental workflow and centralized record-management application (C#, MySQL, CSS).</li>
        </ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">Languages &amp; Collaboration Readiness</h2>
      <p class="lang-line">
        <strong>Languages:</strong> Persian (Native) &nbsp;|&nbsp; English (Professional Technical Working Proficiency — documentation, enterprise vendor tooling &amp; international collaboration).<br />
        <strong>Engagement Models:</strong> Remote Full-Time / Part-Time • Enterprise Infrastructure &amp; Observability Consulting • Architecture Audits &amp; Modernization Projects.
      </p>
    </section>

    <footer class="footer-note">
      <span>Ali Kamalzadeh — Official Portfolio &amp; Interactive Architecture Showcase: <a href="https://alikamalzadeh.ir/en/">https://alikamalzadeh.ir/en/</a></span>
      <span class="mono">VERIFIED ATS PDF // EDITION 2027</span>
    </footer>
  </main>
</body>
</html>
"""


def build_fa_html() -> str:
    return f"""<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>رزومه رسمی علی کمال‌زاده | مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    {COMMON_CSS}
    body {{
      font-family: 'Vazirmatn', 'Inter', Tahoma, sans-serif;
    }}
    .name {{
      font-size: 18.5pt;
      letter-spacing: 0;
    }}
    .headline {{
      font-size: 9.8pt;
    }}
    .summary-text {{
      font-size: 8.3pt;
      line-height: 1.58;
    }}
    .skill-row {{
      font-size: 8pt;
      line-height: 1.5;
    }}
    .entry-role {{
      font-size: 8.95pt;
    }}
    .entry-summary, .bullets li, .arch-desc, .cert-row, .edu-projects li, .lang-line {{
      font-size: 7.95pt;
      line-height: 1.5;
    }}
    .arch-title {{
      font-size: 8.45pt;
    }}
    .arch-outcome {{
      font-size: 7.8pt;
    }}
    .contact-row {{
      font-size: 7.9pt;
      gap: 3px 10px;
    }}
  </style>
</head>
<body class="fa-body">
  <main class="doc">
    <header class="header">
      <div class="header-top">
        <h1 class="name">علی کمال‌زاده</h1>
        <span class="edition-tag">OFFICIAL EXECUTIVE CV // ATS-READY 2027</span>
      </div>
      <div class="headline">مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی (Enterprise Infrastructure &amp; Observability)</div>
      <div class="collab-line">همکاری ریموت • مشاوره معماری زیرساخت و دیتاسنتر • پروژه‌های پایداری، مجازی‌سازی و عملیات ۲۴/۷ NOC</div>
      <div class="contact-row">
        <span class="contact-item"><span class="contact-label">تلفن:</span> <a class="ltr" href="tel:+989156277919">+98 915 627 7919</a></span>
        <span class="contact-item"><span class="contact-label">ایمیل اصلی:</span> <a class="ltr" href="mailto:alikamalzadeh.ir@gmail.com">alikamalzadeh.ir@gmail.com</a></span>
        <span class="contact-item"><span class="contact-label">ایمیل دوم:</span> <a class="ltr" href="mailto:alikamalzadeh.sky@gmail.com">alikamalzadeh.sky@gmail.com</a></span>
        <span class="contact-item"><span class="contact-label">وب‌سایت:</span> <a class="ltr" href="https://alikamalzadeh.ir/fa/">alikamalzadeh.ir</a></span>
        <span class="contact-item"><span class="contact-label">لینکدین:</span> <a class="ltr" href="https://www.linkedin.com/in/ali-kamalzadeh-14874b334/">in/ali-kamalzadeh-14874b334</a></span>
        <span class="contact-item"><span class="contact-label">گیت‌هاب:</span> <a class="ltr" href="https://github.com/Alikamalzadeh">github.com/Alikamalzadeh</a></span>
        <span class="contact-item"><span class="contact-label">تلگرام:</span> <a class="ltr" href="https://t.me/Alikamalzadeh75">@Alikamalzadeh75</a></span>
      </div>
    </header>

    <section class="section">
      <h2 class="section-title">خلاصه اجرایی</h2>
      <p class="summary-text">
        مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی با <strong>بیش از ۱۰ سال تجربه تخصصی در فناوری اطلاعات و تکنولوژی</strong> (شامل ۳ سال راهبری تمام‌وقت محیط‌های حیاتی Production در شرکت اسکای‌روم). دارای تسلط جامع و لایه‌به‌لایه بر طراحی، پیاده‌سازی و راهبری دیتاسنترهای سازمانی؛ از سخت‌افزار سرورها، کلاسترهای مجازی‌سازی، ذخیره‌سازی و معماری پشتیبان‌گیری مقاوم در برابر باج‌افزار گرفته تا امنیت لبه شبکه، اکوسیستم‌های مشاهده‌پذیری و پایش ۲۴/۷ مرکز عملیات (NOC)، و خودکارسازی چرخه عمر زیرساخت مبتنی بر <span class="ltr">Infrastructure as Code</span>. ترکیب پیشینه مهندسی نرم‌افزار با انضباط عملیاتی دقیق جهت حذف نقاط شکست واحد (<span class="ltr">Zero-SPOF</span>)، کاهش محسوس <span class="ltr">MTTR / MTTD</span> و تحقق <strong>۹۹.۹۸٪ تطبیق با SLA سازمانی</strong>.
      </p>
      <div class="metrics-strip">
        <div class="metric-box">
          <div class="metric-val">+10 Years</div>
          <div class="metric-lbl">تجربه جامع فناوری اطلاعات و زیرساخت سازمانی</div>
        </div>
        <div class="metric-box">
          <div class="metric-val">99.98% SLA</div>
          <div class="metric-lbl">پایداری سرویس‌های Production و معماری Zero-SPOF</div>
        </div>
        <div class="metric-box">
          <div class="metric-val">Zero-Drop</div>
          <div class="metric-lbl">پایپ‌لاین‌های لاگ مقیاس‌پذیر و زیرساخت کدپایه IaC</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">حوزه‌های تخصص و معماری فناوری‌ها</h2>
      <div class="skills-list">
        <div class="skill-row"><span class="skill-cat">مشاهده‌پذیری، پایش و مرکز عملیات (NOC):</span> مشاهده‌پذیری جامع (<span class="ltr">Full-Stack Observability</span>)، <span class="ltr">Zabbix Enterprise</span>، <span class="ltr">Prometheus</span>، <span class="ltr">Alertmanager</span>، <span class="ltr">Grafana</span>، <span class="ltr">ELK Stack (Elasticsearch, Logstash, Kibana)</span>، بافرینگ لاگ با <span class="ltr">Apache Kafka</span>، داشبورد به‌عنوان کد (<span class="ltr">Kibana Saved Objects API / NDJSON / Git</span>)، تله‌متری <span class="ltr">HPE iLO</span>، مدیریت حوادث ۲۴/۷ و کاهش <span class="ltr">MTTR / MTTD</span>.</div>
        <div class="skill-row"><span class="skill-cat">مجازی‌سازی، محاسبات و سخت‌افزار دیتاسنتر:</span> <span class="ltr">VMware vSphere (vCenter, ESXi)</span>، <span class="ltr">VMware vSAN</span>، کلاسترهای دسترس‌پذیری بالا (<span class="ltr">HA / DRS</span>)، <span class="ltr">vMotion</span>، سرورهای <span class="ltr">HPE ProLiant (Gen9 / Gen10)</span>، <span class="ltr">HPE iLO RESTful API</span>، کنترلرهای <span class="ltr">RAID</span>، برنامه‌ریزی ظرفیت و نگهداری بدون قطعی سخت‌افزار.</div>
        <div class="skill-row"><span class="skill-cat">ذخیره‌سازی، بکاپ ایمن و بازیابی بحران (DR):</span> <span class="ltr">Veeam Backup &amp; Replication</span>، مخازن تغییرناپذیر ضد باج‌افزار (<span class="ltr">Hardened Immutable Repositories</span>)، مدیریت استوریج سازمانی (<span class="ltr">SAN / vSAN</span>)، مهاجرت نسخه‌های ماژور بدون وقفه، بهینه‌سازی <span class="ltr">RPO / RTO</span> و اجرای منظم مانورهای بازیابی بحران (<span class="ltr">DR Drills</span>).</div>
        <div class="skill-row"><span class="skill-cat">اتوماسیون، زیرساخت به‌مثابه کد (IaC) و DevOps:</span> <span class="ltr">Terraform (vSphere Provider)</span>، <span class="ltr">Terrakube</span>، <span class="ltr">Ansible Playbooks</span>، <span class="ltr">PowerShell 7</span>، <span class="ltr">VMware PowerCLI</span>، <span class="ltr">Bash Scripting</span>، <span class="ltr">Docker</span>، <span class="ltr">Kubernetes (K8s)</span>، <span class="ltr">Git</span>، <span class="ltr">GitLab CI/CD</span>، <span class="ltr">ArgoCD (GitOps)</span>، زیرساخت تغییرناپذیر و <span class="ltr">AI for DevOps (AIOps)</span>.</div>
        <div class="skill-row"><span class="skill-cat">شبکه سازمانی، فایروال و امنیت زیرساخت:</span> فایروال‌های نسل جدید <span class="ltr">FortiGate NGFW</span>، مسیریابی و سوئیچینگ سازمانی، <span class="ltr">VLAN</span> و عیب‌یابی <span class="ltr">TCP/IP</span>، استقرار <span class="ltr">Syslog Collector</span>&zwnj;های ایزوله و پارس لاگ امنیتی، استانداردهای سخت‌سازی امنیتی (<span class="ltr">CEH</span>) و ارزیابی آسیب‌پذیری.</div>
        <div class="skill-row"><span class="skill-cat">عملیات سیستم‌ها، ITSM و پایه نرم‌افزاری:</span> مدیریت سرورهای لینوکس و ویندوز، مدیریت خدمات فناوری اطلاعات (<span class="ltr">ITSM</span>)، مستندسازی فنی و تدوین <span class="ltr">Runbook</span>، کار با <span class="ltr">REST API</span>&zwnj;ها، <span class="ltr">C#</span>، <span class="ltr">PHP</span>، <span class="ltr">Laravel</span> و <span class="ltr">MySQL</span>.</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">سوابق شغلی و تجربیات حرفه‌ای</h2>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری (NOC)</div>
          <div class="entry-date">مهر ۱۴۰۲ – اکنون (تمام‌وقت)</div>
        </div>
        <div class="entry-org">شرکت مهبانگ فناوری‌های پارس (اسکای‌روم) — زیرساخت Production و مرکز عملیات سازمانی</div>
        <div class="entry-summary">طراحی، توسعه و راهبری جامع زیرساخت‌های حیاتی Production اسکای‌روم در تمام لایه‌های مشاهده‌پذیری و NOC، مجازی‌سازی و سخت‌افزار دیتاسنتر، ذخیره‌سازی و بکاپ ایمن، امنیت شبکه و خودکارسازی چرخه عمر سرویس‌ها.</div>
        <ul class="bullets">
          <li>طراحی و راهبری اکوسیستم جامع مشاهده‌پذیری شامل <span class="ltr">Zabbix Enterprise</span>، <span class="ltr">Prometheus</span>، <span class="ltr">Alertmanager</span>، <span class="ltr">Grafana</span> و پایپ‌لاین لاگ مبتنی بر بافرینگ <span class="ltr">Apache Kafka</span> به <span class="ltr">ELK Stack</span> با حذف ریزش لاگ در پیک ترافیک و رفع خستگی هشدار (<span class="ltr">Alert Fatigue</span>).</li>
          <li>استقرار <span class="ltr">Syslog Collector</span>&zwnj;های اختصاصی ایزوله برای فایروال‌های <span class="ltr">FortiGate</span>، تجهیزات شبکه و چیپست‌های <span class="ltr">HPE iLO</span> و پیاده‌سازی <span class="ltr">Dashboard-as-Code</span> از طریق <span class="ltr">Kibana Saved Objects API</span> و رجیستری <span class="ltr">NDJSON</span> تحت کنترل نسخه <span class="ltr">Git</span>.</li>
          <li>مهندسی و نگهداری بدون قطعی کلاسترهای <span class="ltr">VMware vSphere (vCenter, ESXi, vSAN) HA/DRS</span> بر بستر سرورهای <span class="ltr">HPE ProLiant Gen9/Gen10</span> همراه با پایش پیشگیرانه <span class="ltr">iLO/RAID</span> و تحقق <strong>۹۹.۹۸٪ تطبیق با SLA سازمانی</strong>.</li>
          <li>سخت‌سازی زیرساخت <span class="ltr">Veeam Backup &amp; Replication</span> با مخازن تغییرناپذیر ضد باج‌افزار، برنامه‌ریزی و اجرای مهاجرت نسخه‌های ماژور بدون اختلال در <span class="ltr">RPO/RTO</span> و اجرای منظم مانورهای بازیابی بحران (<span class="ltr">DR Drills</span>).</li>
          <li>مدرن‌سازی پروویژن، سخت‌سازی سیستم‌عامل و ممیزی دیتاسنتر با <span class="ltr">Terraform</span>، <span class="ltr">Terrakube</span>، <span class="ltr">Ansible</span> و <span class="ltr">PowerShell 7 / PowerCLI</span>؛ کاهش زمان تحویل سرویس‌ها از چند ساعت به چند دقیقه و حذف کامل <span class="ltr">Configuration Drift</span>.</li>
        </ul>
      </article>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">مسئول فناوری اطلاعات و شبکه | پروژه تقاطع‌های غیرهمسطح زاهدان</div>
          <div class="entry-date">مهر ۱۴۰۰ – اکنون (تمام‌وقت)</div>
        </div>
        <div class="entry-org">مؤسسه نصر مشهد — عملیات فناوری اطلاعات و زیرساخت پروژه</div>
        <ul class="bullets">
          <li>مدیریت و راهبری جامع عملیات فناوری اطلاعات، پایداری شبکه، ارتباطات و تجهیزات سخت‌افزاری پروژه کلان تقاطع‌های غیرهمسطح زاهدان.</li>
          <li>دیجیتال‌سازی، ساختاردهی و استانداردسازی اسناد، سوابق و مستندات فنی پروژه جهت بازیابی دقیق و سریع میان واحدهای اجرایی.</li>
          <li>پشتیبانی مستمر زیرساخت، نگهداری پیشگیرانه و ارائه راهکارهای ارتقای پایداری سیستم‌ها برای تیم‌های پروژه.</li>
        </ul>
      </article>

      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">متخصص زیرساخت فناوری اطلاعات و شبکه</div>
          <div class="entry-date">آبان ۱۳۹۴ – اکنون (پاره‌وقت)</div>
        </div>
        <div class="entry-org">کانون وکلای شهرستان نیشابور — راهبری بلندمدت زیرساخت و ITSM</div>
        <ul class="bullets">
          <li>بیش از یک دهه راهبری و نگهداری مستمر زیرساخت سرورها، شبکه داخلی، سیاست‌های امنیت دسترسی و تجهیزات سازمانی.</li>
          <li>اجرای ساختاری فرایندهای مدیریت خدمات فناوری اطلاعات (<span class="ltr">ITSM</span>)، برنامه‌های پشتیبان‌گیری و تداوم سرویس‌دهی بدون وقفه.</li>
          <li>ارائه مشاوره تخصصی ارتقای سخت‌افزار، بهبود امنیت زیرساخت و عیب‌یابی سریع رخدادهای عملیاتی.</li>
        </ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">معماری‌ها و پروژه‌های کلیدی عملیاتی</h2>

      <div class="arch-item">
        <div class="arch-title">۰۱. معماری پایپ‌لاین متمرکز تله‌متری و لاگ بدون ریزش (<span class="ltr">Kafka + ELK + FortiGate + Dashboard-as-Code</span>)</div>
        <div class="arch-desc">جایگزینی ارسال مستقیم و ناپایدار لاگ‌ها با معماری بافرینگ <span class="ltr">Apache Kafka</span> پیش از <span class="ltr">Logstash/Elasticsearch</span>، استقرار <span class="ltr">Syslog Collector</span>&zwnj;های ایزوله برای فایروال‌های <span class="ltr">FortiGate</span> و سرورهای <span class="ltr">HPE iLO</span> و کدنویسی تمام داشبوردهای <span class="ltr">Kibana</span> در قالب <span class="ltr">NDJSON</span> تحت کنترل <span class="ltr">Git</span>.</div>
        <div class="arch-outcome">دستاورد: ردیابی آنی تهدیدات و تغییرات وضعیت شبکه در مقیاس میلی‌ثانیه بدون ریزش لاگ و حذف خطای انسانی در بازتولید داشبوردها.</div>
      </div>

      <div class="arch-item">
        <div class="arch-title">۰۲. مهندسی کلاسترهای <span class="ltr">vSphere</span>، سخت‌افزار <span class="ltr">HPE ProLiant</span> و پشتیبان‌گیری تغییرناپذیر (<span class="ltr">Hardened Veeam DR</span>)</div>
        <div class="arch-desc">طراحی و راهبری زیرساخت <span class="ltr">HA/DRS</span> و <span class="ltr">vSAN</span> بر بستر <span class="ltr">HPE ProLiant Gen9/Gen10</span> با پایش خودکار <span class="ltr">iLO/RAID</span>؛ سخت‌سازی مخازن بکاپ <span class="ltr">Veeam</span> به‌صورت <span class="ltr">Immutable</span>، اجرای مهاجرت نسخه‌های ماژور بدون قطعی و آزمون‌های دوره‌ای بازیابی بحران (<span class="ltr">DR Drills</span>).</div>
        <div class="arch-outcome">دستاورد: پایداری ۹۹.۹۸٪ مطابق SLA، مصون‌سازی داده‌ها برابر باج‌افزار و کاهش محسوس MTTR در حوادث ذخیره‌سازی و VM.</div>
      </div>

      <div class="arch-item">
        <div class="arch-title">۰۳. مدرن‌سازی مدیریت زیرساخت با رویکرد <span class="ltr">Infrastructure as Code (Terraform, Terrakube, Ansible, PowerCLI)</span></div>
        <div class="arch-desc">مدولارسازی پروویژن خودکار محیط‌های <span class="ltr">vSphere</span> با <span class="ltr">Terraform</span> و ارکستریشن <span class="ltr">Terrakube</span>، اعمال خودکار پالیسی‌های سخت‌سازی سیستم‌عامل با پلی‌بوک‌های <span class="ltr">Ansible</span> و ممیزی دوره‌ای ظرفیت و منابع دیتاسنتر توسط <span class="ltr">PowerShell 7 / PowerCLI</span>.</div>
        <div class="arch-outcome">دستاورد: کاهش زمان تحویل سرویس‌ها از چند ساعت به چند دقیقه با ردیابی ۱۰۰٪ تغییرات در مخازن کد (Git-Tracked Infra).</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">دوره‌های تخصصی و گواهینامه‌های تکمیل‌شده</h2>
      <div class="cert-list">
        <div class="cert-row">
          <div><span class="cert-title">مجازی‌سازی سازمانی <span class="ltr">VMware VCP-DCV</span></span> <span class="cert-provider">— طراحی و راهبری vCenter، ESXi، vSAN، HA/DRS و vMotion</span></div>
          <span class="cert-badge">Completed • 84.7 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">هک قانونمند و امنیت زیرساخت (<span class="ltr">CEH</span>)</span> <span class="cert-provider">— ارزیابی آسیب‌پذیری، سخت‌سازی سرورها و امنیت شبکه</span></div>
          <span class="cert-badge">Completed • 93.75 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">دوره جامع شبکه <span class="ltr">CompTIA Network+</span></span> <span class="cert-provider">— TCP/IP، مسیریابی و سوئیچینگ سازمانی، VLAN و عیب‌یابی ساختاری</span></div>
          <span class="cert-badge">Completed • 92.58 / 100</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">دوره جامع مانیتورینگ سازمانی <span class="ltr">Zabbix</span></span> <span class="cert-provider">— پایش SNMP/IPMI/iLO، طراحی Template، Trigger بدون نویز و داشبورد NOC</span></div>
          <span class="cert-badge">Completed</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">دوره عملی <span class="ltr">DevOps</span> (سانانت)</span> <span class="cert-provider">— Docker، Kubernetes (K8s)، GitLab CI/CD، ArgoCD و GitOps</span></div>
          <span class="cert-badge">Completed</span>
        </div>
        <div class="cert-row">
          <div><span class="cert-title">هوش مصنوعی برای مهندس دوواپس (<span class="ltr">AI For DevOps</span> — سانانت)</span> <span class="cert-provider">— گردش‌کارهای AIOps، خودکارسازی هوشمند و تحلیل سریع رخدادها</span></div>
          <span class="cert-badge">Completed</span>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">تحصیلات و پروژه‌های دانشگاهی</h2>
      <article class="entry">
        <div class="entry-head">
          <div class="entry-role">کارشناسی مهندسی کامپیوتر — گرایش نرم‌افزار</div>
          <div class="entry-date">دی ۱۳۹۶ – خرداد ۱۴۰۰ (Jan 2018 – Jun 2021)</div>
        </div>
        <div class="entry-org">مجتمع آموزش عالی فنی و مهندسی اسفراین (<span class="ltr">Esfarayen University of Technology</span>)</div>
        <ul class="edu-projects">
          <li><strong>سامانه هوشمند مدیریت دانشگاه:</strong> طراحی و پیاده‌سازی پلتفرم خودکارسازی جریان‌های کاری اداری (<span class="ltr">PHP, Laravel, MySQL, CSS</span>).</li>
          <li><strong>سامانه اتوماسیون بیمارستانی:</strong> توسعه سیستم یکپارچه مدیریت پرونده‌ها و گردش کار بخش‌ها (<span class="ltr">C#, MySQL, CSS</span>).</li>
        </ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">زبان‌ها و مدل‌های همکاری</h2>
      <p class="lang-line">
        <strong>زبان‌ها:</strong> فارسی (زبان مادری) &nbsp;|&nbsp; انگلیسی (تسلط تخصصی فنی جهت مستندسازی، کار با منابع رسمی و همکاری بین‌المللی).<br />
        <strong>مدل‌های همکاری:</strong> همکاری ریموت (دورکاری) • مشاوره معماری زیرساخت، مجازی‌سازی و مشاهده‌پذیری • پروژه‌های ارتقا، ممیزی و خودکارسازی دیتاسنتر.
      </p>
    </section>

    <footer class="footer-note">
      <span>وب‌سایت رسمی و نمایشگاه تعاملی معماری‌های علی کمال‌زاده: <a class="ltr" href="https://alikamalzadeh.ir/fa/">https://alikamalzadeh.ir/fa/</a></span>
      <span class="mono">OFFICIAL ATS PDF // EDITION 2027</span>
    </footer>
  </main>
</body>
</html>
"""


def generate_all() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)

    docs = [
        ("Ali-Kamalzadeh-CV-EN.pdf", build_en_html(), "en"),
        ("Ali-Kamalzadeh-CV-FA.pdf", build_fa_html(), "fa"),
    ]

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for filename, html, tag in docs:
            page = browser.new_page(viewport={"width": 794, "height": 1123})
            page.set_content(html, wait_until="networkidle")
            page.evaluate("() => document.fonts.ready")
            page.wait_for_timeout(400)

            pdf_path = OUT_DIR / filename
            page.pdf(
                path=str(pdf_path),
                format="A4",
                print_background=True,
                prefer_css_page_size=True,
            )

            # Capture full HTML preview for quick visual sanity check
            page.screenshot(path=str(PREVIEW_DIR / f"cv_{tag}_preview.png"), full_page=True)
            size_kb = pdf_path.stat().st_size / 1024
            print(f"Generated {pdf_path.name} ({size_kb:.1f} KB)")
            page.close()
        browser.close()


if __name__ == "__main__":
    generate_all()

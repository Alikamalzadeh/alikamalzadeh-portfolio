import type { Locale } from './profile';

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  provider: string;
  status: string;
  score?: string;
  accent: 'emerald' | 'cyan' | 'sky' | 'amber';
  summary: string;
  topics: string[];
}

export interface CaseStudyItem {
  id: string;
  code: string;
  category: string;
  title: string;
  context: string;
  topology: string[];
  challenge: string;
  solutions: string[];
  outcomes: string[];
  stack: string[];
}

export interface TechNoteItem {
  id: string;
  code: string;
  readTime: string;
  tag: string;
  title: string;
  summary: string;
  checklist: string[];
}

export interface ShowcaseLocaleContent {
  certifications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    completedLabel: string;
    scoreLabel: string;
    items: CertificationItem[];
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    subtitle: string;
    topologyLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    outcomesLabel: string;
    items: CaseStudyItem[];
  };
  techNotes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    expandHint: string;
    items: TechNoteItem[];
  };
}

export const showcaseContent: Record<Locale, ShowcaseLocaleContent> = {
  fa: {
    certifications: {
      eyebrow: 'VERIFIED TRAINING & CREDENTIALS',
      title: 'دوره‌های تخصصی و گواهینامه‌های تکمیل‌شده',
      subtitle:
        'مجموعه دوره‌های تخصصی گذرانده‌شده در حوزه مجازی‌سازی دیتاسنتر، شبکه، امنیت، مانیتورینگ سازمانی و DevOps همراه با نمره آزمون و پیاده‌سازی در محیط Production.',
      completedLabel: 'تکمیل‌شده',
      scoreLabel: 'نمره آزمون',
      items: [
        {
          id: 'vcp-dcv',
          code: 'CERT-01',
          title: 'آموزش مجازی‌سازی VMware VCP-DCV',
          provider: 'دوره تخصصی مجازی‌سازی دیتاسنتر',
          status: 'تکمیل‌شده',
          score: '84.7 / 100',
          accent: 'sky',
          summary:
            'طراحی، استقرار و راهبری زیرساخت مجازی‌سازی VMware vSphere شامل vCenter، ESXi، vSAN، شبکه‌های مجازی و دسترس‌پذیری بالا (HA/DRS).',
          topics: ['VMware vCenter', 'ESXi', 'vSAN', 'HA / DRS', 'vMotion'],
        },
        {
          id: 'ceh',
          code: 'CERT-02',
          title: 'دوره آموزش هک و امنیت – هک قانونمند (CEH)',
          provider: 'دوره تخصصی امنیت شبکه و زیرساخت',
          status: 'تکمیل‌شده',
          score: '93.75 / 100',
          accent: 'emerald',
          summary:
            'شناخت بردارهای حمله، ارزیابی آسیب‌پذیری‌ها، سخت‌سازی سرورها و مخازن بکاپ و تحلیل رخدادهای امنیتی لبه شبکه.',
          topics: ['Ethical Hacking', 'Hardening', 'Vulnerability Assessment', 'Network Security'],
        },
        {
          id: 'network-plus',
          code: 'CERT-03',
          title: 'آموزش جامع نتورک پلاس (CompTIA Network+)',
          provider: 'دوره جامع مهندسی و عملیات شبکه',
          status: 'تکمیل‌شده',
          score: '92.58 / 100',
          accent: 'cyan',
          summary:
            'تسلط بر لایه‌های شبکه، آدرس‌دهی IP و Subnetting، مسیریابی و سوئیچینگ سازمانی، VLAN و عیب‌یابی ساختاری لینک‌های ارتباطی.',
          topics: ['TCP/IP', 'Routing & Switching', 'VLAN', 'Diagnostics'],
        },
        {
          id: 'zabbix-complete',
          code: 'CERT-04',
          title: 'دوره جامع مانیتورینگ سازمانی Zabbix',
          provider: 'مانیتورینگ و مرکز عملیات شبکه (NOC)',
          status: 'تکمیل‌شده',
          accent: 'emerald',
          summary:
            'پیاده‌سازی کامل Zabbix برای پایش سرورها، مجازی‌سازی، تجهیزات شبکه و سرویس‌ها؛ طراحی Template، Triggerهای بدون نویز، Escalation و داشبوردهای عملیاتی.',
          topics: ['Zabbix Enterprise', 'SNMP / IPMI / iLO', 'Triggers & Alerts', 'NOC Dashboards'],
        },
        {
          id: 'sananet-devops',
          code: 'CERT-05',
          title: 'دوره عملی DevOps | Docker, Kubernetes, CI/CD & GitOps',
          provider: 'سانانت (SanaNetCo)',
          status: 'تکمیل‌شده',
          accent: 'cyan',
          summary:
            'تجربه عملی از کانتینرسازی با Docker تا ارکستریشن در Kubernetes (K8s)، ساخت پایپ‌لاین‌های GitLab CI/CD و استقرار خودکار مبتنی بر ArgoCD و GitOps.',
          topics: ['Docker', 'Kubernetes (K8s)', 'GitLab CI/CD', 'ArgoCD', 'GitOps'],
        },
        {
          id: 'sananet-ai-devops',
          code: 'CERT-06',
          title: 'دوره هوش مصنوعی برای مهندس دوواپس (AI For DevOps Engineer)',
          provider: 'سانانت (SanaNetCo)',
          status: 'تکمیل‌شده',
          accent: 'amber',
          summary:
            'به‌کارگیری گردش‌کارهای هوشمند (AIOps) در خودکارسازی عملیات زیرساخت، تحلیل سریع‌تر لاگ‌ها و رخدادها و تسریع عیب‌یابی سیستم‌های پیچیده.',
          topics: ['AI for DevOps', 'AIOps', 'Automation', 'Log Analysis'],
        },
      ],
    },
    caseStudies: {
      eyebrow: 'PRODUCTION ARCHITECTURES // CASE STUDIES',
      title: 'مطالعات موردی و معماری‌های عملیاتی',
      subtitle:
        'معماری‌های واقعی پیاده‌سازی‌شده در محیط Production برای حذف گلوگاه‌های پایش، تضمین Zero-Downtime و خودکارسازی کامل زیرساخت.',
      topologyLabel: 'DATA & CONTROL FLOW',
      challengeLabel: 'چالش عملیاتی',
      solutionLabel: 'راه‌حل مهندسی‌شده',
      outcomesLabel: 'دستاوردهای قابل اندازه‌گیری',
      items: [
        {
          id: 'observability-kafka-elk',
          code: 'ARCH-01',
          category: 'Observability & Log Pipeline',
          title: 'معماری پایپ‌لاین متمرکز تله‌متری و لاگ‌های سازمانی (Kafka + ELK + FortiGate + Dashboards-as-Code)',
          context: 'Log Aggregation at Scale • Enterprise NOC',
          topology: ['FortiGate / iLO', 'Isolated Syslog', 'Kafka Buffer', 'ELK + Git NDJSON'],
          challenge:
            'خستگی هشدار (Alert Fatigue)، از دست رفتن لاگ‌های حساس دیوایس‌های لبه شبکه (FortiGate و سوییچ‌ها) در زمان پیک ترافیک، و وابستگی به ساخت دستی داشبوردها.',
          solutions: [
            'استقرار معماری بافرینگ پایدار با Apache Kafka برای جلوگیری از گلوگاه ورودی لاگ‌ها به الاستیک‌سرچ.',
            'پیاده‌سازی Syslog Collectorهای اختصاصی ایزوله جهت دریافت لاگ‌های تجهیزات شبکه و سرورهای HPE iLO.',
            'پیاده‌سازی داشبوردهای سازمانی به عنوان کد (Dashboard as Code) با استفاده از Kibana Saved Objects API و رجیستری NDJSON تحت کنترل نسخه (Git).',
          ],
          outcomes: [
            'ردیابی آنی تهدیدات و تغییرات وضعیت شبکه در چند میلی‌ثانیه بدون ایجاد بار اضافی روی سرورها.',
            'استانداردسازی دید عملیاتی NOC و حذف کامل خطای انسانی در بازتولید داشبوردها.',
          ],
          stack: ['Apache Kafka', 'ELK Stack', 'FortiGate', 'Syslog Collectors', 'Kibana API / NDJSON', 'Git'],
        },
        {
          id: 'vsphere-hpe-hardened-veeam',
          code: 'ARCH-02',
          category: 'Compute, Storage & Hardened DR',
          title: 'مهندسی کلاسترهای VMware vSphere، سخت‌افزار HPE ProLiant و معماری پشتیبان‌گیری ایمن (Hardened Veeam)',
          context: 'Zero-SPOF Virtualization & Immutable Backup',
          topology: ['HPE iLO / RAID', 'vSphere HA/DRS', 'Immutable Veeam', 'Verified DR Drill'],
          challenge:
            'نگهداری و ارتقای بدون قطعی کلاسترهای حساس سازمانی، پایش پیشگیرانه خرابی قطعات سخت‌افزاری سرورها، و مصون‌سازی مخازن پشتیبان‌گیری در برابر باج‌افزارها و قطعی‌های ناگهانی.',
          solutions: [
            'طراحی و راهبری زیرساخت مجازی‌سازی HA/DRS بر بستر سرورهای HPE ProLiant Gen9/Gen10 با پایش خودکار چیپست‌های iLO و آرایه‌های RAID.',
            'سخت‌سازی (Hardening) زیرساخت پشتیبان‌گیری Veeam Backup & Replication و تدوین سناریوهای مهاجرت نسخه‌های ماژور بدون اختلال در RPO و RTO.',
            'یکپارچه‌سازی فرآیندهای ریکاوری آزمایشی (Disaster Recovery Drill) جهت تضمین پایداری داده‌ها.',
          ],
          outcomes: [
            'تطبیق ۹۹.۹۸٪ با شاخص‌های SLA سازمانی و حذف وقفه عملیاتی در تعمیرات سخت‌افزاری.',
            'کاهش چشمگیر MTTR در حوادث بحرانی ذخیره‌سازی و ماشین‌های مجازی.',
          ],
          stack: ['VMware vSphere', 'vSAN / HA / DRS', 'HPE ProLiant Gen9/10', 'iLO & RAID', 'Hardened Veeam', 'DR Drills'],
        },
        {
          id: 'iac-terraform-ansible',
          code: 'ARCH-03',
          category: 'Infrastructure Automation & IaC',
          title: 'مدرن‌سازی مدیریت زیرساخت با رویکرد Infrastructure as Code (Terraform & Ansible)',
          context: 'Immutable Infrastructure & Zero Configuration Drift',
          topology: ['Git PR', 'Terrakube + TF', 'vSphere Provision', 'Ansible + PowerCLI'],
          challenge:
            'اتلاف زمان در ساخت دستی ماشین‌های مجازی، ناهماهنگی در پیکربندی سرورها (Configuration Drift) و زمان‌بر بودن عیب‌یابی تغییرات دستی.',
          solutions: [
            'استقرار پروویژن خودکار محیط‌های مجازی‌سازی vSphere از طریق Terraform و ارکستراسیون ورک‌فلوها توسط Terrakube.',
            'مدیریت کانفیگ و استقرار یکپارچه تنظیمات امنیتی سیستم‌عامل‌ها با پلی‌بوک‌های استاندارد Ansible.',
            'استفاده از اسکریپت‌های تحلیلی پیشرفته PowerShell 7 و PowerCLI جهت آدیت دوره‌ای منابع و گزارش‌گیری خودکار دیتاسنتر.',
          ],
          outcomes: [
            'کاهش زمان راه‌اندازی و تحویل سرویس‌ها از چند ساعت به چند دقیقه.',
            'ردیابی دقیق و ثبت تمام تغییرات زیرساخت در مخازن کد (Git-tracked infrastructure).',
          ],
          stack: ['Terraform', 'Terrakube', 'Ansible', 'PowerCLI', 'PowerShell 7', 'vSphere API', 'Git'],
        },
      ],
    },
    techNotes: {
      eyebrow: 'ENGINEERING RUNBOOKS & NOTES',
      title: 'یادداشت‌های فنی و چک‌لیست‌های عملیاتی (Runbooks)',
      subtitle:
        'چک‌لیست‌های مهندسی برگرفته از عملیات واقعی در پایپ‌لاین‌های لاگ، کلاسترهای vSphere/HPE و اتوماسیون زیرساخت.',
      expandHint: 'مشاهده چک‌لیست',
      items: [
        {
          id: 'note-kafka-elk-alerts',
          code: 'RUNBOOK-01',
          readTime: '۳ دقیقه',
          tag: 'Observability / Kafka + ELK',
          title: 'طراحی پایپ‌لاین لاگ بدون ریزش (Zero-Drop) با Kafka، Syslog ایزوله و Dashboard-as-Code',
          summary:
            'چگونه در پیک ترافیک فایروال FortiGate و سرورهای HPE iLO از گلوگاه الاستیک‌سرچ و Alert Fatigue جلوگیری کنیم.',
          checklist: [
            'قرار دادن Apache Kafka میان Syslog Collectorهای ایزوله و Logstash/Elasticsearch به‌عنوان بافر ضد-فشار (Backpressure Buffer).',
            'نسخه‌بندی تمام داشبوردهای Kibana به‌صورت فایل‌های NDJSON در Git و استقرار خودکار از طریق Kibana Saved Objects API.',
            'اعمال Hysteresis و وابستگی Triggerها در Zabbix و Alertmanager برای حذف طوفان هشدار هنگام قطعی لینک بالادستی.',
            'همبستگی (Correlation) متریک‌های Prometheus/Zabbix با لاگ‌های پارس‌شده FortiGate جهت کاهش MTTD به زیر یک دقیقه.',
          ],
        },
        {
          id: 'note-vsphere-veeam',
          code: 'RUNBOOK-02',
          readTime: '۴ دقیقه',
          tag: 'VMware / HPE / Veeam',
          title: 'چک‌لیست پایداری کلاستر vSphere، سخت‌افزار HPE ProLiant و سخت‌سازی Veeam',
          summary:
            'اقدامات حیاتی برای حفظ SLA ۹۹.۹۸٪، پیشگیری از خرابی دیسک و ایمن‌سازی مخازن بکاپ ضد باج‌افزار.',
          checklist: [
            'پایش خودکار چیپست HPE iLO RESTful API (وضعیت دیسک‌ها، کش کنترلر RAID، منبع تغذیه افزونه و دما).',
            'تضمین فعال‌بودن مخازن تغییرناپذیر (Hardened Immutable Repository) در Veeam و اعتبارسنجی منظم RPO/RTO.',
            'بررسی سلامت vSAN، فضای Datastoreها، هم‌زمانی NTP و حذف Snapshotهای قدیمی پیش از هر ارتقای ماژور.',
            'اجرای دوره‌ای Disaster Recovery Drill و مستندسازی دقیق زمان واقعی بازیابی (Actual RTO).',
          ],
        },
        {
          id: 'note-iac-terraform',
          code: 'RUNBOOK-03',
          readTime: '۳ دقیقه',
          tag: 'IaC / Terraform + Ansible',
          title: 'حذف Configuration Drift در دیتاسنتر با Terraform، Terrakube و PowerCLI 7',
          summary:
            'تبدیل استقرار دستی ماشین‌های مجازی به پایپ‌لاین تکرارپذیر، ممیزی‌پذیر و تحت کنترل Git.',
          checklist: [
            'مدولارسازی تعریف ماشین‌های مجازی vSphere در Terraform و اجرای متمرکز Plan/Apply با Terrakube و Remote State ایمن.',
            'اجرای خودکار پلی‌بوک‌های سخت‌سازی سیستم‌عامل، Agentهای مانیتورینگ و پالیسی‌های امنیتی توسط Ansible بلافاصله پس از پروویژن.',
            'زمان‌بندی اسکریپت‌های PowerShell 7 و PowerCLI جهت آدیت منابع بلااستفاده، Orphaned VMDKها و گزارش ظرفیت کلاستر.',
            'ممنوعیت تغییرات دستی در Production و ثبت تمامی تغییرات زیرساخت از طریق Pull Request در Git.',
          ],
        },
      ],
    },
  },
  en: {
    certifications: {
      eyebrow: 'VERIFIED TRAINING & CREDENTIALS',
      title: 'Completed Certifications & Technical Training',
      subtitle:
        'Specialized enterprise courses completed across datacenter virtualization, networking, ethical hacking, observability, DevOps, and AI-assisted operations.',
      completedLabel: 'Completed',
      scoreLabel: 'Exam Score',
      items: [
        {
          id: 'vcp-dcv',
          code: 'CERT-01',
          title: 'VMware VCP-DCV Virtualization',
          provider: 'Data Center Virtualization Training',
          status: 'Completed',
          score: '84.7 / 100',
          accent: 'sky',
          summary:
            'Enterprise VMware vSphere architecture and administration covering vCenter, ESXi, vSAN, virtual networking, and High Availability (HA/DRS).',
          topics: ['VMware vCenter', 'ESXi', 'vSAN', 'HA / DRS', 'vMotion'],
        },
        {
          id: 'ceh',
          code: 'CERT-02',
          title: 'Certified Ethical Hacker (CEH) — Security & Ethical Hacking',
          provider: 'Infrastructure & Network Security',
          status: 'Completed',
          score: '93.75 / 100',
          accent: 'emerald',
          summary:
            'Attack surface assessment, vulnerability analysis, server & backup repository hardening, and security-aware incident response.',
          topics: ['Ethical Hacking', 'Hardening', 'Vulnerability Assessment', 'Network Security'],
        },
        {
          id: 'network-plus',
          code: 'CERT-03',
          title: 'CompTIA Network+ Comprehensive',
          provider: 'Enterprise Networking Foundations',
          status: 'Completed',
          score: '92.58 / 100',
          accent: 'cyan',
          summary:
            'End-to-end networking fundamentals spanning TCP/IP, subnetting, enterprise routing & switching, VLAN segmentation, and structured diagnostics.',
          topics: ['TCP/IP', 'Routing & Switching', 'VLAN', 'Diagnostics'],
        },
        {
          id: 'zabbix-complete',
          code: 'CERT-04',
          title: 'Complete Enterprise Zabbix Monitoring',
          provider: 'NOC & Infrastructure Observability',
          status: 'Completed',
          accent: 'emerald',
          summary:
            'Full-stack Zabbix deployment for servers, virtualization, network gear, and services—custom templates, low-noise triggers, escalations, and NOC dashboards.',
          topics: ['Zabbix Enterprise', 'SNMP / IPMI / iLO', 'Triggers & Alerts', 'NOC Dashboards'],
        },
        {
          id: 'sananet-devops',
          code: 'CERT-05',
          title: 'Practical DevOps | Docker, Kubernetes, CI/CD & GitOps',
          provider: 'SanaNetCo',
          status: 'Completed',
          accent: 'cyan',
          summary:
            'Hands-on progression from Docker containerization to Kubernetes (K8s) orchestration, GitLab CI/CD pipelines, and ArgoCD GitOps delivery.',
          topics: ['Docker', 'Kubernetes (K8s)', 'GitLab CI/CD', 'ArgoCD', 'GitOps'],
        },
        {
          id: 'sananet-ai-devops',
          code: 'CERT-06',
          title: 'AI For DevOps Engineer',
          provider: 'SanaNetCo',
          status: 'Completed',
          accent: 'amber',
          summary:
            'Applying AIOps workflows to infrastructure automation, rapid incident & log triage, and accelerated troubleshooting across complex environments.',
          topics: ['AI for DevOps', 'AIOps', 'Automation', 'Log Analysis'],
        },
      ],
    },
    caseStudies: {
      eyebrow: 'PRODUCTION ARCHITECTURES // CASE STUDIES',
      title: 'Production Architecture Case Studies',
      subtitle:
        'Proven enterprise engineering architectures designed to eliminate ingestion bottlenecks, guarantee zero-downtime resilience, and eliminate configuration drift.',
      topologyLabel: 'DATA & CONTROL FLOW',
      challengeLabel: 'Operational Challenge',
      solutionLabel: 'Engineered Solution',
      outcomesLabel: 'Quantifiable Outcomes',
      items: [
        {
          id: 'observability-kafka-elk',
          code: 'ARCH-01',
          category: 'Observability & Log Pipeline',
          title: 'Centralized Enterprise Telemetry & Log Pipeline (Kafka + ELK + FortiGate + Dashboards-as-Code)',
          context: 'Log Aggregation at Scale • Enterprise NOC',
          topology: ['FortiGate / iLO', 'Isolated Syslog', 'Kafka Buffer', 'ELK + Git NDJSON'],
          challenge:
            'Alert fatigue, dropped security logs from edge devices (FortiGate firewalls & switches) during traffic peaks, and brittle manual dashboard maintenance.',
          solutions: [
            'Deployed resilient Apache Kafka buffering ahead of Elasticsearch to absorb ingestion spikes without backpressure drops.',
            'Engineered isolated Syslog Collectors dedicated to network edge gear and HPE iLO hardware telemetry.',
            'Implemented Dashboard-as-Code using the Kibana Saved Objects API and a Git-versioned NDJSON registry.',
          ],
          outcomes: [
            'Real-time millisecond visibility into network threats and state changes without adding overhead to production hosts.',
            'Standardized NOC operational views and eliminated manual human error when reproducing dashboards.',
          ],
          stack: ['Apache Kafka', 'ELK Stack', 'FortiGate', 'Syslog Collectors', 'Kibana API / NDJSON', 'Git'],
        },
        {
          id: 'vsphere-hpe-hardened-veeam',
          code: 'ARCH-02',
          category: 'Compute, Storage & Hardened DR',
          title: 'VMware vSphere Clusters, HPE ProLiant Hardware & Hardened Veeam DR Architecture',
          context: 'Zero-SPOF Virtualization & Immutable Backup',
          topology: ['HPE iLO / RAID', 'vSphere HA/DRS', 'Immutable Veeam', 'Verified DR Drill'],
          challenge:
            'Maintaining and upgrading mission-critical clusters with zero downtime, catching hardware degradation proactively, and shielding backups from ransomware and outages.',
          solutions: [
            'Architected and operated vSphere HA/DRS clusters on HPE ProLiant Gen9/Gen10 servers with automated iLO chipset and RAID telemetry.',
            'Hardened Veeam Backup & Replication with immutable repositories and planned zero-downtime major version upgrades preserving RPO/RTO.',
            'Integrated recurring Disaster Recovery Drills to verify actual recoverability under realistic failure scenarios.',
          ],
          outcomes: [
            'Sustained 99.98% enterprise SLA compliance with zero operational interruption during hardware maintenance.',
            'Significantly reduced MTTR across critical storage and virtual machine incidents.',
          ],
          stack: ['VMware vSphere', 'vSAN / HA / DRS', 'HPE ProLiant Gen9/10', 'iLO & RAID', 'Hardened Veeam', 'DR Drills'],
        },
        {
          id: 'iac-terraform-ansible',
          code: 'ARCH-03',
          category: 'Infrastructure Automation & IaC',
          title: 'Infrastructure Modernization with Infrastructure as Code (Terraform & Ansible)',
          context: 'Immutable Infrastructure & Zero Configuration Drift',
          topology: ['Git PR', 'Terrakube + TF', 'vSphere Provision', 'Ansible + PowerCLI'],
          challenge:
            'Time-consuming manual VM provisioning, cross-server configuration drift, and slow root-cause tracing of ad-hoc manual changes.',
          solutions: [
            'Automated VMware vSphere provisioning using Terraform modules orchestrated through Terrakube workflows.',
            'Standardized OS configuration management and baseline security hardening with modular Ansible playbooks.',
            'Built PowerShell 7 & PowerCLI analytical scripts for automated datacenter resource auditing and capacity reporting.',
          ],
          outcomes: [
            'Compressed infrastructure provisioning and service delivery time from hours down to minutes.',
            'Achieved full auditability with every infrastructure change tracked in Git repositories.',
          ],
          stack: ['Terraform', 'Terrakube', 'Ansible', 'PowerCLI', 'PowerShell 7', 'vSphere API', 'Git'],
        },
      ],
    },
    techNotes: {
      eyebrow: 'ENGINEERING RUNBOOKS & NOTES',
      title: 'Technical Notes & Operational Runbooks',
      subtitle:
        'Field-tested engineering checklists distilled from enterprise log pipelines, vSphere/HPE operations, and IaC automation.',
      expandHint: 'View checklist',
      items: [
        {
          id: 'note-kafka-elk-alerts',
          code: 'RUNBOOK-01',
          readTime: '3 min',
          tag: 'Observability / Kafka + ELK',
          title: 'Zero-Drop Log Ingestion with Kafka, Isolated Syslog Collectors & Dashboard-as-Code',
          summary:
            'Preventing Elasticsearch bottlenecks and NOC alert fatigue during FortiGate & HPE iLO traffic spikes.',
          checklist: [
            'Place Apache Kafka between isolated Syslog Collectors and Logstash/Elasticsearch as a durable backpressure buffer.',
            'Version-control all Kibana dashboards as NDJSON artifacts in Git and promote them via the Kibana Saved Objects API.',
            'Enforce trigger dependencies and hysteresis in Zabbix & Alertmanager to prevent alert storms during upstream outages.',
            'Correlate Prometheus/Zabbix metrics with parsed FortiGate logs to drive MTTD below 60 seconds.',
          ],
        },
        {
          id: 'note-vsphere-veeam',
          code: 'RUNBOOK-02',
          readTime: '4 min',
          tag: 'VMware / HPE / Veeam',
          title: 'Resilience Checklist for vSphere Clusters, HPE ProLiant & Hardened Veeam',
          summary:
            'Operational controls to sustain 99.98% SLA, detect hardware faults early, and enforce immutable backups.',
          checklist: [
            'Monitor HPE iLO RESTful API continuously for physical disk health, RAID controller cache, dual PSUs, and thermals.',
            'Enforce Hardened Linux Immutable Repositories in Veeam and audit RPO/RTO compliance continuously.',
            'Validate vSAN health, datastore headroom, NTP synchronization, and stale snapshot cleanup before major upgrades.',
            'Execute scheduled Disaster Recovery Drills and record actual measured RTO against SLA commitments.',
          ],
        },
        {
          id: 'note-iac-terraform',
          code: 'RUNBOOK-03',
          readTime: '3 min',
          tag: 'IaC / Terraform + Ansible',
          title: 'Eliminating Configuration Drift with Terraform, Terrakube & PowerCLI 7',
          summary:
            'Turning manual VM builds into repeatable, auditable, Git-driven datacenter automation.',
          checklist: [
            'Codify vSphere VM templates as reusable Terraform modules orchestrated via Terrakube with locked remote state.',
            'Trigger Ansible playbooks post-provisioning to apply OS hardening baselines and monitoring agents automatically.',
            'Schedule PowerShell 7 & PowerCLI audit scripts to flag orphaned VMDKs, zombie snapshots, and capacity headroom.',
            'Eliminate ad-hoc production console edits by routing every infrastructure mutation through Git Pull Requests.',
          ],
        },
      ],
    },
  },
};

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
  challenge: string;
  architecture: string;
  impact: string[];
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
    challengeLabel: string;
    architectureLabel: string;
    impactLabel: string;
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
        'مجموعه دوره‌های تخصصی گذرانده‌شده در حوزه مجازی‌سازی، شبکه، امنیت، مانیتورینگ سازمانی و DevOps همراه با نمره آزمون و کاربرد عملی در محیط Production.',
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
            'شناخت بردارهای حمله، ارزیابی آسیب‌پذیری‌ها، ایمن‌سازی سرویس‌ها و تحلیل رخدادهای امنیتی برای افزایش تاب‌آوری سرورها و شبکه.',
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
            'تسلط بر لایه‌های شبکه، آدرس‌دهی IP و Subnetting، مسیریابی و سوئیچینگ، VLAN، عیب‌یابی ساختاری و پایداری لینک‌های ارتباطی.',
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
            'پیاده‌سازی کامل Zabbix برای پایش سرورها، مجازی‌سازی، تجهیزات شبکه و سرویس‌ها؛ طراحی Template، Triggerهای دقیق، Escalation و داشبوردهای عملیاتی.',
          topics: ['Zabbix 7', 'SNMP / IPMI', 'Triggers & Alerts', 'NOC Dashboards'],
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
            'به‌کارگیری ابزارها و گردش‌کارهای هوش مصنوعی در خودکارسازی عملیات زیرساخت، تحلیل سریع‌تر لاگ‌ها و رخدادها، مستندسازی و افزایش سرعت عیب‌یابی.',
          topics: ['AI for DevOps', 'AIOps', 'Automation', 'Log Analysis'],
        },
      ],
    },
    caseStudies: {
      eyebrow: 'ARCHITECTURE CASE STUDIES',
      title: 'مطالعات موردی و معماری‌های عملیاتی',
      subtitle:
        'خلاصه ساختاریافته از سناریوهای واقعی طراحی و نگهداشت زیرساخت، مانیتورینگ و عملیات IT (بدون افشای داده‌های محرمانه سازمانی).',
      challengeLabel: 'چالش عملیاتی',
      architectureLabel: 'معماری و ابزارها',
      impactLabel: 'دستاوردها',
      items: [
        {
          id: 'unified-observability',
          code: 'CASE-01',
          category: 'NOC & Observability',
          title: 'پایش یکپارچه زیرساخت، لاگ و متریک با Zabbix، Prometheus، Grafana و ELK',
          context: 'محیط Production پرترافیک • ۳ سال تجربه عملیاتی',
          challenge:
            'پراکندگی هشدارها در لایه‌های سخت‌افزار، سیستم‌عامل، مجازی‌سازی و سرویس باعث تأخیر در تشخیص ریشه‌ای (RCA) و خستگی هشدار (Alert Fatigue) در شیفت‌های NOC می‌شود.',
          architecture:
            'تلفیق پایش زیرساخت و سخت‌افزار در Zabbix، جمع‌آوری متریک‌های دقیق در Prometheus، تجمیع و جست‌وجوی لاگ‌ها در ELK Stack و یکپارچه‌سازی دید عملیاتی روی داشبوردهای Grafana.',
          impact: [
            'کاهش چشمگیر زمان کشف رخداد (MTTD) و تسریع تحلیل ریشه‌ای خطاها',
            'ارائه گزارش‌های شفاف پایداری، ظرفیت‌سنجی و SLA برای تیم‌های فنی',
            'پوشش هم‌زمان سرورهای HPE، کلاستر مجازی‌سازی، دیوایس‌های شبکه و سرویس‌ها',
          ],
          stack: ['Zabbix', 'Prometheus', 'Grafana', 'ELK Stack', 'NOC Runbooks'],
        },
        {
          id: 'vsphere-vsan-hp',
          code: 'CASE-02',
          category: 'Virtualization & Hardware',
          title: 'مدیریت کلاستر VMware vSphere (vCenter، ESXi، vSAN) روی سرورهای HPE ProLiant',
          context: 'زیرساخت مجازی‌سازی و ذخیره‌سازی سازمانی',
          challenge:
            'تضمین تداوم سرویس در زمان نگهداری سخت‌افزاری، بروزرسانی‌ها یا خطای دیسک/نود، نیازمند هماهنگی دقیق بین لایه سخت‌افزار HPE و کلاستر مجازی‌سازی است.',
          architecture:
            'مدیریت متمرکز میزبان‌های ESXi از طریق vCenter، راهبری ذخیره‌سازی توزیع‌شده vSAN، پایش سلامت سخت‌افزار سرورهای HP (iLO/RAID/Thermal) و اجرای رویه‌های پشتیبان‌گیری و DR.',
          impact: [
            'پایداری مداوم ماشین‌های مجازی حیاتی و تعادل بار پردازشی و ذخیره‌سازی',
            'تشخیص پیشگیرانه خطاهای سخت‌افزاری سرورهای HP پیش از بروز قطعی سرویس',
            'مستندسازی دقیق توپولوژی سرورها، کلاسترها و رویه‌های بازیابی بحران',
          ],
          stack: ['VMware vCenter', 'ESXi', 'vSAN', 'HPE ProLiant', 'iLO', 'Backup & DR'],
        },
        {
          id: 'enterprise-it-digitization',
          code: 'CASE-03',
          category: 'IT Ops & Modernization',
          title: 'راهبری عملیات شبکه و استانداردسازی دیجیتال مستندات پروژه‌های کلان',
          context: 'پروژه تقاطع‌های غیرهمسطح زاهدان + خدمات IT سازمانی',
          challenge:
            'مدیریت حجم بالای سوابق فنی و اداری در کنار حفظ پایداری شبکه و پشتیبانی کاربران در پروژه‌های اجرایی نیازمند ساختار منظم و قابل ردیابی بود.',
          architecture:
            'پیاده‌سازی نظم‌بخشی و دیجیتال‌سازی اسناد، استانداردسازی رویه‌های پشتیبانی و ITSM، و بهره‌گیری از پیشینه مهندسی نرم‌افزار (PHP/Laravel، C#، MySQL) برای خودکارسازی گردش‌کارها.',
          impact: [
            'دسترسی سریع، طبقه‌بندی‌شده و استاندارد به اسناد و سوابق پروژه',
            'ارتقای پایداری شبکه داخلی و کاهش توقف کاری تیم‌های اجرایی',
            'ایجاد رویه‌های شفاف ثبت و پیگیری درخواست‌های پشتیبانی فنی',
          ],
          stack: ['Networking', 'ITSM', 'Digitization', 'Documentation', 'Automation'],
        },
      ],
    },
    techNotes: {
      eyebrow: 'ENGINEERING RUNBOOKS & NOTES',
      title: 'یادداشت‌های فنی و چک‌لیست‌های عملیاتی (Runbooks)',
      subtitle:
        'چک‌لیست‌های کوتاه و کاربردی برگرفته از تجربه روزمره در NOC، مجازی‌سازی و استقرار مدرن.',
      expandHint: 'مشاهده چک‌لیست',
      items: [
        {
          id: 'note-zabbix-alerts',
          code: 'RUNBOOK-01',
          readTime: '۳ دقیقه',
          tag: 'Monitoring / Zabbix',
          title: 'چگونه Alert Fatigue را در Zabbix و Grafana به حداقل برسانیم؟',
          summary:
            'اصول تفکیک هشدارهای عملیاتی واقعی از نویزهای لحظه‌ای برای حفظ تمرکز تیم NOC.',
          checklist: [
            'استفاده از آستانه‌های ترکیبی و Hysteresis (شرط Recovery جداگانه) به‌جای Triggerهای تک‌لحظه‌ای.',
            'تعریف وابستگی Triggerها (Trigger Dependencies) تا در زمان قطعی سوئیچ/میزبان، ده‌ها هشدار تکراری ارسال نشود.',
            'دسته‌بندی سطح Severity (Warning برای ظرفیت‌سنجی، High/Disaster فقط برای اقدام فوری انسانی).',
            'تلفیق متریک‌های Zabbix/Prometheus با لاگ‌های ELK در داشبورد Grafana برای عیب‌یابی زیر ۲ دقیقه.',
          ],
        },
        {
          id: 'note-vsphere-health',
          code: 'RUNBOOK-02',
          readTime: '۴ دقیقه',
          tag: 'VMware / HPE',
          title: 'چک‌لیست سلامت کلاستر VMware vSphere، vSAN و سرورهای HPE',
          summary:
            'مواردی که پیش از هر Maintenance Window یا به‌صورت دوره‌ای در زیرساخت مجازی‌سازی بررسی می‌شوند.',
          checklist: [
            'بررسی وضعیت سلامت سخت‌افزار HPE iLO (دیسک‌ها، آرایه RAID، منبع تغذیه افزونه و دمای پردازنده‌ها).',
            'کنترل وضعیت Skyline/vSAN Health، فضای آزاد Datastoreها و عدم وجود Snapshotهای قدیمی و حجیم.',
            'اطمینان از هم‌زمانی دقیق ساعت (NTP) روی تمام میزبان‌های ESXi، vCenter و سرورهای مانیتورینگ.',
            'راستی‌آزمایی زمان‌بندی و سلامت فایل‌های Backup و تست دوره‌ای بازیابی (Restore Verification).',
          ],
        },
        {
          id: 'note-cicd-directadmin',
          code: 'RUNBOOK-03',
          readTime: '۲ دقیقه',
          tag: 'DevOps / CI/CD',
          title: 'استقرار سریع سایت‌های استاتیک مدرن روی DirectAdmin با GitHub Actions',
          summary:
            'چگونه بدون نیاز به Node.js روی هاست اشتراکی، یک پایپ‌لاین خودکار، سبک و امن بسازیم.',
          checklist: [
            'استفاده از Astro SSG برای تولید خروجی زیر ۱ مگابایت بدون دیتابیس و بدون ریسک امنیتی PHP.',
            'ساخت اکانت FTP محدود به مسیر دامنه (Chroot) و نگهداری اطلاعات اتصال در GitHub Secrets با پروتکل FTPS.',
            'تنظیم هدرهای کش در .htaccess (غیرفعال‌سازی کش LiteSpeed برای HTML و کش طولانی برای فایل‌های هش‌شده _astro).',
            'مستثنی کردن مسیر .well-known در پایپ‌لاین برای حفظ تمدید خودکار گواهی SSL.',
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
        'Specialized hands-on courses completed across virtualization, networking, ethical hacking, enterprise monitoring, DevOps, and AI-assisted operations.',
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
            'Attack surface assessment, vulnerability analysis, server & network hardening, and security-aware incident response.',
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
            'End-to-end networking fundamentals spanning TCP/IP, subnetting, routing & switching, VLAN segmentation, and systematic troubleshooting.',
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
            'Full-stack Zabbix deployment for servers, virtualization, network gear, and services—custom templates, precision triggers, escalations, and NOC dashboards.',
          topics: ['Zabbix 7', 'SNMP / IPMI', 'Triggers & Alerts', 'NOC Dashboards'],
        },
        {
          id: 'sananet-devops',
          code: 'CERT-05',
          title: 'Practical DevOps | Docker, Kubernetes, CI/CD & GitOps',
          provider: 'SanaNetCo',
          status: 'Completed',
          accent: 'cyan',
          summary:
            'Hands-on progression from Docker containerization to Kubernetes (K8s) orchestration, GitLab CI/CD pipelines, and ArgoCD GitOps workflows.',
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
            'Applying AI workflows to infrastructure automation, faster incident & log triage, runbook generation, and operational efficiency.',
          topics: ['AI for DevOps', 'AIOps', 'Automation', 'Log Analysis'],
        },
      ],
    },
    caseStudies: {
      eyebrow: 'ARCHITECTURE CASE STUDIES',
      title: 'Operational Architecture Case Studies',
      subtitle:
        'Sanitized engineering highlights across production observability, VMware virtualization, HPE server operations, and enterprise IT standardization.',
      challengeLabel: 'Operational Challenge',
      architectureLabel: 'Architecture & Stack',
      impactLabel: 'Key Outcomes',
      items: [
        {
          id: 'unified-observability',
          code: 'CASE-01',
          category: 'NOC & Observability',
          title: 'Unified Full-Stack Observability with Zabbix, Prometheus, Grafana & ELK',
          context: 'High-Traffic Production • 3 Years Hands-On',
          challenge:
            'Fragmented alerts across hardware, hypervisors, network devices, and application layers slow down root-cause analysis (RCA) and create alert fatigue in NOC shifts.',
          architecture:
            'Combined Zabbix for infrastructure/hardware telemetry, Prometheus for time-series metrics, ELK Stack for centralized log analysis, and Grafana for unified NOC visibility.',
          impact: [
            'Reduced Mean Time to Detect (MTTD) and accelerated cross-layer root-cause triage',
            'Delivered clear SLA, capacity, and infrastructure stability reports for engineering teams',
            'Unified coverage across HPE servers, VMware clusters, network gear, and core services',
          ],
          stack: ['Zabbix', 'Prometheus', 'Grafana', 'ELK Stack', 'NOC Runbooks'],
        },
        {
          id: 'vsphere-vsan-hp',
          code: 'CASE-02',
          category: 'Virtualization & Hardware',
          title: 'VMware vSphere (vCenter, ESXi, vSAN) Cluster Ops on HPE ProLiant Hardware',
          context: 'Enterprise Compute & Storage Virtualization',
          challenge:
            'Keeping mission-critical workloads uninterrupted during maintenance windows, hardware faults, or storage contention requires tight hardware-to-cluster coordination.',
          architecture:
            'Centralized ESXi administration via vCenter, vSAN distributed storage stewardship, proactive HPE ProLiant hardware monitoring (iLO/RAID/thermal), and structured Backup & DR.',
          impact: [
            'Sustained high availability and balanced compute/storage resource pools',
            'Detected HPE server hardware anomalies proactively before service impact',
            'Maintained clean cluster documentation and repeatable disaster recovery routines',
          ],
          stack: ['VMware vCenter', 'ESXi', 'vSAN', 'HPE ProLiant', 'iLO', 'Backup & DR'],
        },
        {
          id: 'enterprise-it-digitization',
          code: 'CASE-03',
          category: 'IT Ops & Modernization',
          title: 'Network Operations & Digital Record Standardization for Large-Scale Projects',
          context: 'Zahedan Intersections Project & Organizational IT',
          challenge:
            'Managing high-volume project documentation alongside uninterrupted network connectivity and day-to-day technical support required repeatable standards.',
          architecture:
            'Digitized and indexed operational records, established ITSM support procedures, and leveraged a software engineering foundation (C#, PHP/Laravel, MySQL) for workflow efficiency.',
          impact: [
            'Transformed scattered records into structured, fast-retrieval digital documentation',
            'Improved local network reliability and reduced downtime for field & office teams',
            'Established predictable IT service management and technical support workflows',
          ],
          stack: ['Networking', 'ITSM', 'Digitization', 'Documentation', 'Automation'],
        },
      ],
    },
    techNotes: {
      eyebrow: 'ENGINEERING RUNBOOKS & NOTES',
      title: 'Technical Notes & Operational Runbooks',
      subtitle:
        'Concise field checklists distilled from daily NOC, virtualization, and DevOps delivery workflows.',
      expandHint: 'View checklist',
      items: [
        {
          id: 'note-zabbix-alerts',
          code: 'RUNBOOK-01',
          readTime: '3 min',
          tag: 'Monitoring / Zabbix',
          title: 'Eliminating Alert Fatigue in Zabbix & Grafana NOC Pipelines',
          summary:
            'Practical rules to separate actionable incidents from transient noise during 24/7 monitoring.',
          checklist: [
            'Use multi-condition thresholds and hysteresis (distinct recovery expressions) instead of single-sample triggers.',
            'Configure trigger dependencies so an upstream host or switch outage never floods the NOC with child alerts.',
            'Enforce strict severity tiers: Warning for capacity trends, High/Disaster strictly for immediate human action.',
            'Correlate Zabbix/Prometheus metrics with ELK logs inside Grafana to cut root-cause triage under 2 minutes.',
          ],
        },
        {
          id: 'note-vsphere-health',
          code: 'RUNBOOK-02',
          readTime: '4 min',
          tag: 'VMware / HPE',
          title: 'Production Health Checklist for VMware vSphere, vSAN & HPE Servers',
          summary:
            'Pre-maintenance and routine checks to keep compute and storage clusters resilient.',
          checklist: [
            'Audit HPE iLO hardware telemetry: physical drives, RAID controller battery/cache, dual PSUs, and thermals.',
            'Verify vSAN health checks, datastore headroom, and clean up stale or oversized VM snapshots.',
            'Confirm consistent NTP clock synchronization across ESXi hosts, vCenter, and observability servers.',
            'Validate backup job completion and run periodic restore drills to guarantee real DR readiness.',
          ],
        },
        {
          id: 'note-cicd-directadmin',
          code: 'RUNBOOK-03',
          readTime: '2 min',
          tag: 'DevOps / CI/CD',
          title: 'Zero-Overhead Static CI/CD on DirectAdmin with GitHub Actions & FTPS',
          summary:
            'Delivering modern static sites on shared hosting without server-side Node.js or database overhead.',
          checklist: [
            'Ship pure static assets with Astro SSG (<1 MB footprint, zero database, minimal attack surface).',
            'Isolate deployments with a domain-chrooted FTP user and encrypted GitHub Secrets over FTPS.',
            'Configure .htaccess to bypass LiteSpeed HTML caching while setting immutable long-term cache for hashed assets.',
            'Exclude .well-known paths in CI/CD so Let’s Encrypt AutoSSL renewals remain untouched.',
          ],
        },
      ],
    },
  },
};

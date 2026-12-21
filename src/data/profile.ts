export type Locale = 'fa' | 'en';

export type SpecializationIcon =
  | 'monitoring'
  | 'infrastructure'
  | 'virtualization'
  | 'networking'
  | 'sysadmin'
  | 'devops';

export type SkillCategory =
  | 'observability'
  | 'virtualization'
  | 'automation'
  | 'storage'
  | 'networking';

export interface SocialLinkConfig {
  id: 'linkedin' | 'github' | 'telegram' | 'whatsapp';
  label: Record<Locale, string>;
  handle: string;
  url: string;
  /** Set to false once you replace the placeholder URL with your real profile link */
  isPlaceholder?: boolean;
}

export interface IranianMessengerConfig {
  id: 'eitaa' | 'bale' | 'rubika';
  label: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  phoneDisplay: string;
  webUrl: string;
}

export interface SpecializationItem {
  id: string;
  icon: SpecializationIcon;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
  span: 'wide' | 'normal';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  active: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface AcademicProject {
  title: string;
  description: string;
  stack: string[];
}

export interface SkillTag {
  name: string;
  category: SkillCategory;
}

export interface TelemetryNode {
  id: string;
  name: string;
  role: string;
  status: string;
  uptime: string;
  latency: string;
  load: string;
  metrics: { label: string; value: string; percent: number }[];
  sparkline: number[];
}

export interface ValueBadge {
  label: string;
  value: string;
}

export interface LocaleContent {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    brandRole: string;
    links: { href: string; label: string }[];
    switchLangLabel: string;
    switchLangShort: string;
    themeToggleLabel: string;
    statusText: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    headline: string;
    bio: string;
    collaborationLabel: string;
    collaborationMode: string;
    availability: string;
    currentCompanyLabel: string;
    currentCompanyName: string;
    currentCompanyRole: string;
    primaryCta: string;
    secondaryCta: string;
    printCta: string;
    downloadCvPrimaryCta: string;
    downloadCvAltCta: string;
    quickStats: { value: string; label: string }[];
    valueBadges: ValueBadge[];
    nocPanel: {
      title: string;
      environment: string;
      liveLabel: string;
      uptimeLabel: string;
      latencyLabel: string;
      loadLabel: string;
      nodes: TelemetryNode[];
      logTitle: string;
      logs: { time: string; level: 'OK' | 'INFO'; message: string }[];
    };
  };
  specializations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: SpecializationItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: 'all' | SkillCategory; label: string }[];
  };
  slaTool: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tierLabel: string;
    dailyLabel: string;
    monthlyLabel: string;
    yearlyLabel: string;
    architectureLabel: string;
    tiers: {
      id: string;
      sla: string;
      badge: string;
      daily: string;
      monthly: string;
      yearly: string;
      architecture: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    degree: string;
    institution: string;
    period: string;
    projectsHeading: string;
    projects: AcademicProject[];
    skillsLabel: string;
    skills: string[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    collaborationCardLabel: string;
    collaborationCardTitle: string;
    collaborationCardDesc: string;
    collaborationTags: string[];
    copyAction: string;
    copiedFeedback: string;
    emailCopiedToast: string;
    phoneCopiedToast: string;
    sendEmailAction: string;
    callAction: string;
    socialsHeading: string;
    domesticMessengersHeading: string;
    domesticMessengersNote: string;
    openWebAppAction: string;
    openProfileAction: string;
    placeholderBadge: string;
    responseNote: string;
    cvSectionTitle: string;
    cvSectionDesc: string;
    cvDownloadFaLabel: string;
    cvDownloadEnLabel: string;
  };
  footer: {
    tagline: string;
    rights: string;
    builtWith: string;
    backToTop: string;
    systemStatus: string;
  };
}

/**
 * Shared site configuration & contact details.
 */
export const siteConfig = {
  domain: 'https://alikamalzadeh.ir',
  displayDomain: 'alikamalzadeh.ir',
  email: 'alikamalzadeh.ir@gmail.com',
  secondaryEmail: 'alikamalzadeh.sky@gmail.com',
  phoneDisplay: '+98 915 627 7919',
  phoneLocalDisplay: '0915 627 7919',
  phoneHref: 'tel:+989156277919',
  skyroomUrl: 'https://www.skyroom.online',
  ogImage: '/og-image.jpg',
  portraitImage: '/images/ali-kamalzadeh-portrait.webp',
  portraitImageJpg: '/images/ali-kamalzadeh-portrait.jpg',
  cvFiles: {
    fa: '/cv/Ali-Kamalzadeh-CV-FA.pdf',
    en: '/cv/Ali-Kamalzadeh-CV-EN.pdf',
  },
  socials: [
    {
      id: 'linkedin',
      label: { fa: 'لینکدین', en: 'LinkedIn' },
      handle: 'in/ali-kamalzadeh-14874b334',
      url: 'https://www.linkedin.com/in/ali-kamalzadeh-14874b334/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: { fa: 'گیت‌هاب', en: 'GitHub' },
      handle: 'github.com/Alikamalzadeh',
      url: 'https://github.com/Alikamalzadeh',
      isPlaceholder: false,
    },
    {
      id: 'telegram',
      label: { fa: 'تلگرام', en: 'Telegram' },
      handle: '@Alikamalzadeh75',
      url: 'https://t.me/Alikamalzadeh75',
      isPlaceholder: false,
    },
    {
      id: 'whatsapp',
      label: { fa: 'واتساپ', en: 'WhatsApp' },
      handle: '+98 915 627 7919',
      url: 'https://wa.me/989156277919',
      isPlaceholder: false,
    },
  ] satisfies SocialLinkConfig[],
  iranianMessengers: [
    {
      id: 'eitaa',
      label: { fa: 'ایتا', en: 'Eitaa' },
      subtitle: { fa: 'ارتباط با شماره همراه', en: 'Reach via mobile number' },
      phoneDisplay: '0915 627 7919',
      webUrl: 'https://web.eitaa.com/',
    },
    {
      id: 'bale',
      label: { fa: 'بله', en: 'Bale' },
      subtitle: { fa: 'ارتباط با شماره همراه', en: 'Reach via mobile number' },
      phoneDisplay: '0915 627 7919',
      webUrl: 'https://web.bale.ai/',
    },
    {
      id: 'rubika',
      label: { fa: 'روبیکا', en: 'Rubika' },
      subtitle: { fa: 'ارتباط با شماره همراه', en: 'Reach via mobile number' },
      phoneDisplay: '0915 627 7919',
      webUrl: 'https://web.rubika.ir/',
    },
  ] satisfies IranianMessengerConfig[],
};

/**
 * Granular 5-domain Enterprise Technical Inventory
 */
export const skillTags: SkillTag[] = [
  // Observability & Telemetry
  { name: 'Zabbix Enterprise', category: 'observability' },
  { name: 'Prometheus', category: 'observability' },
  { name: 'Grafana', category: 'observability' },
  { name: 'ELK Stack (Elasticsearch / Logstash / Kibana)', category: 'observability' },
  { name: 'Apache Kafka (Log Buffering)', category: 'observability' },
  { name: 'Dashboard-as-Code (Kibana API / NDJSON)', category: 'observability' },
  { name: 'iLO Telemetry', category: 'observability' },
  { name: 'Alertmanager', category: 'observability' },
  { name: 'Log Aggregation at Scale', category: 'observability' },
  { name: 'MTTR / MTTD Reduction', category: 'observability' },

  // Virtualization & Compute
  { name: 'VMware vSphere (vCenter / ESXi)', category: 'virtualization' },
  { name: 'VMware vSAN', category: 'virtualization' },
  { name: 'HPE ProLiant Gen9 / Gen10', category: 'virtualization' },
  { name: 'HPE iLO RESTful API', category: 'virtualization' },
  { name: 'Cluster HA / DRS', category: 'virtualization' },
  { name: 'VMware VCP-DCV', category: 'virtualization' },

  // Automation & IaC
  { name: 'Terraform (vSphere Provider)', category: 'automation' },
  { name: 'Terrakube Orchestration', category: 'automation' },
  { name: 'Ansible Playbooks', category: 'automation' },
  { name: 'PowerCLI', category: 'automation' },
  { name: 'PowerShell 7', category: 'automation' },
  { name: 'Bash Scripting', category: 'automation' },
  { name: 'Docker & Kubernetes (K8s)', category: 'automation' },
  { name: 'Git / GitLab CI/CD / ArgoCD (GitOps)', category: 'automation' },
  { name: 'Immutable Infrastructure', category: 'automation' },
  { name: 'AI for DevOps (AIOps)', category: 'automation' },

  // Storage, Backup & DR
  { name: 'Veeam Backup & Replication', category: 'storage' },
  { name: 'Hardened Immutable Repositories', category: 'storage' },
  { name: 'Enterprise Storage Management', category: 'storage' },
  { name: 'RPO / RTO Optimization', category: 'storage' },
  { name: 'Disaster Recovery Drills', category: 'storage' },

  // Networking & Security
  { name: 'FortiGate Next-Gen Firewalls', category: 'networking' },
  { name: 'Enterprise Switching & Routing', category: 'networking' },
  { name: 'Isolated Syslog Collectors & Parsing', category: 'networking' },
  { name: 'Hardening Standards (CEH)', category: 'networking' },
  { name: 'CompTIA Network+', category: 'networking' },
];

export const profileContent: Record<Locale, LocaleContent> = {
  fa: {
    meta: {
      title: 'علی کمال‌زاده | مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی',
      description:
        'پورتفولیو رسمی علی کمال‌زاده — مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی با بیش از ۱۰ سال تجربه در معماری، راهبری و خودکارسازی دیتاسنتر، شبکه، امنیت، ذخیره‌سازی، بازیابی بحران و عملیات ۲۴/۷ NOC.',
      ogLocale: 'fa_IR',
    },
    nav: {
      brandRole: 'INFRASTRUCTURE & OBSERVABILITY',
      links: [
        { href: '#specializations', label: 'تخصص‌ها' },
        { href: '#case-studies', label: 'معماری‌ها' },
        { href: '#experience', label: 'تجربیات' },
        { href: '#certifications', label: 'دوره‌ها' },
        { href: '#contact', label: 'ارتباط سریع' },
      ],
      switchLangLabel: 'تغییر زبان به انگلیسی',
      switchLangShort: 'EN',
      themeToggleLabel: 'تغییر حالت روشن / تاریک',
      statusText: 'سیستم‌ها پایدار',
      menuLabel: 'باز کردن منو',
    },
    hero: {
      eyebrow: 'ENTERPRISE INFRASTRUCTURE // OBSERVABILITY & IAC // 2027',
      name: 'علی کمال‌زاده',
      headline:
        'مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری سازمانی (Enterprise Infrastructure & Observability)',
      bio: 'بیش از یک دهه تجربه تخصصی در طراحی، پیاده‌سازی و راهبری جامع زیرساخت‌های حیاتی سازمانی؛ از مهندسی لایه فیزیکی دیتاسنتر، مجازی‌سازی، ذخیره‌سازی و امنیت شبکه تا معماری مشاهده‌پذیری و پایش ۲۴/۷ مرکز عملیات (NOC)، تداوم کسب‌وکار و بازیابی بحران، و خودکارسازی چرخه عمر سرویس‌ها بر مبنای استانداردهای سخت‌گیرانه SLA و تاب‌آوری بدون نقطه شکست واحد.',
      collaborationLabel: 'مدل همکاری',
      collaborationMode: 'همکاری ریموت، مشاوره معماری زیرساخت و پروژه‌ای',
      availability: 'آماده همکاری در طراحی معماری زیرساخت، مشاهده‌پذیری، مجازی‌سازی و تحول عملیاتی سازمان‌ها',
      currentCompanyLabel: 'فعالیت فعلی (تمام‌وقت)',
      currentCompanyName: 'شرکت مهبانگ فناوری‌های پارس (اسکای‌روم)',
      currentCompanyRole: 'مجازی‌سازی، مشاهده‌پذیری و NOC سازمانی',
      primaryCta: 'ارتباط سریع',
      secondaryCta: 'مشاهده معماری‌ها',
      printCta: 'نسخه چاپی صفحه',
      downloadCvPrimaryCta: 'دانلود رزومه PDF (فارسی)',
      downloadCvAltCta: 'نسخه انگلیسی (ATS)',
      quickStats: [
        { value: '+10', label: 'سال تجربه' },
        { value: '99.98%', label: 'تطبیق با شاخص‌های SLA سازمانی' },
        { value: '0-SPOF', label: 'معماری پایدار و بدون نقطه شکست واحد' },
      ],
      valueBadges: [
        {
          label: 'معماری و پایداری',
          value: 'End-to-End Datacenter, Virtualization & Zero-SPOF HA',
        },
        {
          label: 'مشاهده‌پذیری و NOC',
          value: 'Full-Stack Observability, Telemetry & 24/7 Incident Ops',
        },
        {
          label: 'اتوماسیون و تداوم سرویس',
          value: 'IaC Lifecycle Governance, Security Hardening & DR',
        },
      ],
      nocPanel: {
        title: 'کنسول تله‌متری و معماری سازمانی',
        environment: 'PROD // ENTERPRISE-NOC',
        liveLabel: 'عملیاتی',
        uptimeLabel: 'پایداری',
        latencyLabel: 'تأخیر پایپ‌لاین',
        loadLabel: 'بار کلاستر',
        nodes: [
          {
            id: 'obs',
            name: 'OBS-KAFKA-ELK',
            role: 'پایپ‌لاین لاگ Kafka، ELK و FortiGate',
            status: 'ZERO-DROP',
            uptime: '99.98%',
            latency: '1.2ms',
            load: '31%',
            metrics: [
              { label: 'Kafka Ingestion Buffer', value: '0 Drops', percent: 99 },
              { label: 'FortiGate & iLO Syslog', value: 'Isolated', percent: 96 },
              { label: 'Kibana Dashboards-as-Code', value: 'Git-Synced', percent: 100 },
            ],
            sparkline: [32, 36, 35, 41, 39, 43, 45, 42, 47, 44, 46, 45],
          },
          {
            id: 'virt',
            name: 'VSPHERE-HPE-HA',
            role: 'کلاستر vSphere / vSAN و Hardened Veeam',
            status: 'ZERO-SPOF',
            uptime: '99.98%',
            latency: '0.7ms',
            load: '42%',
            metrics: [
              { label: 'vSphere HA / DRS & vSAN', value: 'Balanced', percent: 88 },
              { label: 'HPE Gen9/10 iLO & RAID', value: 'Healthy', percent: 98 },
              { label: 'Hardened Veeam Immutable', value: 'DR Verified', percent: 100 },
            ],
            sparkline: [46, 50, 49, 54, 53, 56, 54, 58, 57, 60, 58, 59],
          },
          {
            id: 'iac',
            name: 'IAC-TERRAFORM',
            role: 'اتوماسیون Terraform، Terrakube و Ansible',
            status: 'CONVERGED',
            uptime: '100.0%',
            latency: '0.4ms',
            load: '19%',
            metrics: [
              { label: 'Terraform + Terrakube', value: '0 Drift', percent: 100 },
              { label: 'Ansible Hardening Roles', value: 'Enforced', percent: 97 },
              { label: 'PowerCLI 7 Audit Jobs', value: 'Automated', percent: 95 },
            ],
            sparkline: [20, 22, 25, 24, 28, 27, 26, 30, 29, 27, 31, 28],
          },
        ],
        logTitle: 'تله‌متری لحظه‌ای پایپ‌لاین و کلاستر',
        logs: [
          { time: '00:01', level: 'OK', message: 'Kafka -> Logstash -> ELK pipeline healthy (FortiGate & HPE iLO)' },
          { time: '00:04', level: 'INFO', message: 'Kibana Saved Objects NDJSON synced via Git CI/CD' },
          { time: '00:09', level: 'OK', message: 'vSphere HA/DRS & Hardened Veeam immutable repo verified' },
        ],
      },
    },
    specializations: {
      eyebrow: 'ENTERPRISE CAPABILITIES // BENTO ARCHITECTURE',
      title: 'حوزه‌های تخصصی و معماری زیرساخت',
      subtitle:
        'رویکردی جامع و لایه‌به‌لایه به مهندسی زیرساخت سازمانی؛ از سخت‌افزار و شبکه تا مجازی‌سازی، ذخیره‌سازی، مشاهده‌پذیری عمیق، امنیت و خودکارسازی تمام‌عیار محیط‌های Production.',
      items: [
        {
          id: 'monitoring-noc',
          icon: 'monitoring',
          code: 'MOD-01',
          title: 'مشاهده‌پذیری، پایش جامع و عملیات NOC',
          subtitle: 'Full-Stack Observability & 24/7 NOC Operations',
          description:
            'طراحی و راهبری اکوسیستم جامع مشاهده‌پذیری (متریک، لاگ و تله‌متری) و مرکز عملیات شبکه؛ از جمع‌آوری بدون ریزش لاگ‌ها و حذف Alert Fatigue تا استانداردسازی داشبوردها به‌عنوان کد، تحلیل ریشه‌ای حوادث و کاهش مستمر MTTR و MTTD.',
          highlights: ['Kafka-Buffered ELK', 'Zabbix & Prometheus', 'Dashboard-as-Code', 'MTTR / MTTD Reduction'],
          metricLabel: 'INGESTION',
          metricValue: 'ZERO-DROP',
          span: 'wide',
        },
        {
          id: 'virtualization',
          icon: 'virtualization',
          code: 'MOD-02',
          title: 'مجازی‌سازی سازمانی و مهندسی دیتاسنتر',
          subtitle: 'Enterprise Virtualization, Compute & Server Hardware',
          description:
            'مهندسی، مقیاس‌پذیری و نگهداری بدون قطعی کلاسترهای مجازی‌سازی و سرورهای فیزیکی دیتاسنتر با تمرکز بر دسترس‌پذیری بالا (HA/DRS)، مدیریت ظرفیت، پایش پیشگیرانه سخت‌افزار و حذف کامل نقاط شکست واحد.',
          highlights: ['vCenter / ESXi / vSAN', 'HPE ProLiant & iLO', 'Zero-SPOF HA/DRS'],
          metricLabel: 'SLA',
          metricValue: '99.98%',
          span: 'normal',
        },
        {
          id: 'infrastructure',
          icon: 'infrastructure',
          code: 'MOD-03',
          title: 'ذخیره‌سازی، بکاپ ایمن و تداوم کسب‌وکار',
          subtitle: 'Enterprise Storage, Hardened Backup & DR',
          description:
            'طراحی و راهبری سیستم‌های ذخیره‌سازی سازمانی، معماری پشتیبان‌گیری تغییرناپذیر مقاوم در برابر باج‌افزار، مهاجرت‌های حساس بدون اختلال سرویس، بهینه‌سازی شاخص‌های RPO/RTO و اجرای منظم مانورهای بازیابی بحران.',
          highlights: ['Hardened Veeam', 'Immutable Repos', 'RPO/RTO Optimization', 'DR Drills'],
          metricLabel: 'RESILIENCE',
          metricValue: 'IMMUTABLE',
          span: 'normal',
        },
        {
          id: 'devops',
          icon: 'devops',
          code: 'MOD-04',
          title: 'خودکارسازی، IaC و مهندسی عملیات مدرن',
          subtitle: 'Infrastructure as Code, Automation & CI/CD',
          description:
            'تبدیل عملیات دستی و پرخطا به فرایندهای کدپایه، تکرارپذیر و ممیزی‌پذیر تحت کنترل نسخه؛ شامل پروویژن خودکار زیرساخت، مدیریت یکپارچه پیکربندی و حذف Configuration Drift، ممیزی خودکار دیتاسنتر و پایپ‌لاین‌های تحویل پیوسته.',
          highlights: ['Terraform & Terrakube', 'Ansible Playbooks', 'PowerCLI & PS 7', 'Git-Tracked Infra'],
          metricLabel: 'DELIVERY',
          metricValue: 'IAC / GITOPS',
          span: 'wide',
        },
        {
          id: 'networking',
          icon: 'networking',
          code: 'MOD-05',
          title: 'شبکه سازمانی، فایروال و سخت‌سازی امنیت',
          subtitle: 'Enterprise Networking, NGFW & Security Hardening',
          description:
            'طراحی، ایمن‌سازی و راهبری شبکه‌های سازمانی، فایروال‌های نسل جدید، مسیریابی و سوئیچینگ لایه هسته و دسترسی، تفکیک و پارس امن لاگ‌های تجهیزات لبه شبکه و اعمال استانداردهای سخت‌سازی امنیتی در سراسر زیرساخت.',
          highlights: ['FortiGate NGFW', 'Isolated Syslog Collectors', 'Network Hardening', 'CEH / Network+'],
          metricLabel: 'SECURITY',
          metricValue: 'HARDENED',
          span: 'normal',
        },
        {
          id: 'sysadmin',
          icon: 'sysadmin',
          code: 'MOD-06',
          title: 'مدیریت سیستم‌ها، کانتینرها، ITSM و AIOps',
          subtitle: 'Linux/Windows Ops, Containers, ITSM & AIOps',
          description:
            'راهبری جامع سرورهای لینوکس و ویندوز، محیط‌های کانتینری و ارکستریشن، حاکمیت خدمات فناوری اطلاعات (ITSM)، مستندسازی استاندارد و بهره‌گیری از گردش‌کارهای هوشمند (AIOps) جهت تسریع عملیات و عیب‌یابی.',
          highlights: ['Docker & K8s', 'GitLab CI/CD & ArgoCD', 'ITSM & Linux/Windows', 'AIOps'],
          metricLabel: 'PIPELINE',
          metricValue: 'ZERO-DRIFT',
          span: 'normal',
        },
      ],
    },
    skills: {
      eyebrow: 'GRANULAR TECHNICAL INVENTORY',
      title: 'معماری فناوری‌ها و ابزارهای تخصصی',
      subtitle:
        'دسته‌بندی دقیق ابزارهای عملیاتی در ۵ لایه کلیدی زیرساخت سازمانی برای ارزیابی سریع مدیران فنی و CTOها.',
      filters: [
        { id: 'all', label: 'همه لایه‌ها' },
        { id: 'observability', label: 'مشاهده‌پذیری و تله‌متری' },
        { id: 'virtualization', label: 'مجازی‌سازی و HPE' },
        { id: 'automation', label: 'اتوماسیون و IaC' },
        { id: 'storage', label: 'ذخیره‌سازی، Veeam و DR' },
        { id: 'networking', label: 'شبکه، FortiGate و امنیت' },
      ],
    },
    slaTool: {
      eyebrow: 'NOC UTILITY // SLA & UPTIME BUDGET',
      title: 'محاسبه‌گر تعاملی سطح دسترس‌پذیری (SLA)',
      subtitle:
        'سطح پایداری مورد نظر سرویس خود را انتخاب کنید تا بودجه قطعی مجاز و معماری پیشنهادی زیرساخت را ببینید.',
      tierLabel: 'انتخاب سطح SLA',
      dailyLabel: 'حداکثر قطعی مجاز روزانه',
      monthlyLabel: 'حداکثر قطعی مجاز ماهانه',
      yearlyLabel: 'حداکثر قطعی مجاز سالانه',
      architectureLabel: 'معماری پیشنهادی',
      tiers: [
        {
          id: '99.9',
          sla: '99.9%',
          badge: 'THREE NINES',
          daily: '1m 26s',
          monthly: '43m 50s',
          yearly: '8h 45m 57s',
          architecture:
            'پایش پیوسته Zabbix/Prometheus/Grafana، بافرینگ لاگ‌ها و بکاپ منظم با Veeam.',
        },
        {
          id: '99.95',
          sla: '99.95%',
          badge: 'PRODUCTION STD',
          daily: '43s',
          monthly: '21m 55s',
          yearly: '4h 22m 58s',
          architecture:
            'کلاستر vSphere HA/DRS روی سرورهای HPE، پایش پیشگیرانه iLO/RAID و Runbookهای مستند NOC.',
        },
        {
          id: '99.98',
          sla: '99.98%',
          badge: 'ENTERPRISE TARGET',
          daily: '17.3s',
          monthly: '8m 46s',
          yearly: '1h 45m 12s',
          architecture:
            'معماری Zero-SPOF، پایپ‌لاین لاگ Kafka-to-ELK، مخازن Immutable Veeam و بازیابی آزمایشی منظم (DR Drill).',
        },
        {
          id: '99.99',
          sla: '99.99%',
          badge: 'FOUR NINES',
          daily: '8.6s',
          monthly: '4m 23s',
          yearly: '52m 36s',
          architecture:
            'توزیع Active-Active، ذخیره‌سازی افزونه vSAN/SAN، خودکارسازی IaC با Terraform/Ansible و Failover بدون دخالت دستی.',
        },
      ],
    },
    experience: {
      eyebrow: 'OPERATIONAL TIMELINE',
      title: 'سوابق شغلی و تجربیات حرفه‌ای',
      subtitle:
        'بیش از یک دهه مسیر مهندسی در فناوری اطلاعات؛ از راهبری شبکه، سیستم‌ها و خدمات IT تا معماری جامع زیرساخت Production، مجازی‌سازی، مشاهده‌پذیری سازمانی و خودکارسازی مدرن.',
      currentBadge: 'فعال',
      items: [
        {
          id: 'skyroom',
          role: 'مهندس ارشد زیرساخت، مجازی‌سازی و مشاهده‌پذیری (NOC)',
          company: 'شرکت مهبانگ فناوری‌های پارس (اسکای‌روم)',
          employmentType: 'تمام‌وقت',
          period: 'مهر ۱۴۰۲ – اکنون (۳ سال تجربه Production)',
          location: 'همکاری تمام‌وقت (Enterprise NOC & Infra)',
          active: true,
          summary:
            'طراحی، توسعه و راهبری جامع زیرساخت‌های حیاتی Production اسکای‌روم؛ شامل معماری مشاهده‌پذیری و پایش ۲۴/۷ NOC، مهندسی کلاسترهای مجازی‌سازی و سخت‌افزار سرورها، ذخیره‌سازی و بازیابی بحران، امنیت شبکه و خودکارسازی چرخه عمر سرویس‌ها.',
          bullets: [
            'طراحی و راهبری اکوسیستم جامع مشاهده‌پذیری و تله‌متری (Zabbix، Prometheus، Grafana، Apache Kafka و ELK Stack) همراه با Syslog Collectorهای ایزوله برای فایروال‌های FortiGate و سرورهای HPE iLO و استانداردسازی داشبوردها به‌عنوان کد (Dashboard-as-Code با Kibana API و NDJSON تحت Git)',
            'مهندسی و مدیریت بدون قطعی کلاسترهای VMware vSphere (vCenter، ESXi، vSAN) بر بستر سرورهای HPE ProLiant Gen9/Gen10، پایش پیشگیرانه سخت‌افزار و آرایه‌های RAID، سخت‌سازی Veeam Backup & Replication با مخازن تغییرناپذیر و اجرای منظم مانورهای DR',
            'خودکارسازی چرخه عمر، پیکربندی و ممیزی دیتاسنتر با Terraform، Terrakube، Ansible و PowerShell 7 / PowerCLI، حذف Configuration Drift و تحقق ۹۹.۹۸٪ تطبیق با SLA سازمانی با کاهش محسوس MTTR و MTTD',
          ],
          tags: [
            'Observability & NOC',
            'Kafka + ELK',
            'Zabbix / Prometheus / Grafana',
            'VMware vSphere / vSAN',
            'HPE ProLiant & iLO',
            'Hardened Veeam & DR',
            'FortiGate NGFW',
            'Terraform / Ansible / PowerCLI',
          ],
        },
        {
          id: 'nasr',
          role: 'مسئول فناوری اطلاعات و شبکه | پروژه تقاطع‌های غیرهمسطح زاهدان',
          company: 'مؤسسه نصر مشهد (Nasr Institute, Mashhad)',
          employmentType: 'تمام‌وقت',
          period: 'مهر ۱۴۰۰ – اکنون (Oct 2021 – Present)',
          location: 'همکاری پروژه‌ای و عملیاتی',
          active: true,
          summary:
            'مدیریت عملیات فناوری اطلاعات و زیرساخت شبکه پروژه کلان تقاطع‌های غیرهمسطح زاهدان همراه با استانداردسازی و دیجیتال‌سازی اسناد فنی.',
          bullets: [
            'مدیریت و راهبری عملیات فناوری اطلاعات، پایداری ارتباطات و تجهیزات شبکه پروژه تقاطع‌های غیرهمسطح زاهدان',
            'دیجیتال‌سازی، ساختاردهی و استانداردسازی اسناد، سوابق و مستندات فنی پروژه برای بازیابی دقیق و سریع',
            'پشتیبانی مستمر زیرساخت و ارائه راهکارهای ارتقای پایداری سیستم‌ها برای تیم‌های اجرایی',
          ],
          tags: ['IT Operations', 'Enterprise Networking', 'Documentation', 'Digitization'],
        },
        {
          id: 'bar-association',
          role: 'متخصص زیرساخت فناوری اطلاعات و شبکه',
          company: 'کانون وکلای شهرستان نیشابور (Neyshabur County Bar Association)',
          employmentType: 'پاره‌وقت',
          period: 'آبان ۱۳۹۴ – اکنون (Nov 2015 – Present)',
          location: 'پشتیبانی و مدیریت زیرساخت',
          active: true,
          summary:
            'راهبری بلندمدت زیرساخت فناوری اطلاعات، پایداری شبکه، مدیریت خدمات IT (ITSM) و پشتیبانی تخصصی.',
          bullets: [
            'مدیریت و نگهداشت مداوم زیرساخت سرور، شبکه داخلی و امنیت دسترسی‌های سازمانی',
            'اجرای فرایندهای مدیریت خدمات فناوری اطلاعات (ITSM) و تداوم سرویس‌دهی بدون وقفه',
            'ارائه مشاوره تخصصی ارتقای سخت‌افزار، پشتیبان‌گیری و عیب‌یابی سریع رخدادها',
          ],
          tags: ['IT Infrastructure', 'Networking', 'ITSM', 'Technical Support'],
        },
      ],
    },
    education: {
      eyebrow: 'ACADEMIC FOUNDATION',
      title: 'تحصیلات و پروژه‌های دانشگاهی',
      subtitle:
        'پایه مهندسی نرم‌افزار که قدرت اسکریپت‌نویسی، کار با APIها، پایگاه‌داده و نگاه Infrastructure-as-Code را در عملیات زیرساخت تقویت کرده است.',
      degree: 'کارشناسی مهندسی کامپیوتر – گرایش نرم‌افزار',
      institution: 'مجتمع آموزش عالی فنی و مهندسی اسفراین (Esfarayen University of Technology)',
      period: 'دی ۱۳۹۶ – خرداد ۱۴۰۰ (Jan 2018 – Jun 2021)',
      projectsHeading: 'پروژه‌های شاخص دانشگاهی',
      projects: [
        {
          title: 'سامانه هوشمند مدیریت دانشگاه',
          description:
            'طراحی و پیاده‌سازی سامانه هوشمند مدیریت دانشگاه با هدف خودکارسازی جریان‌های کاری اداری و کاهش فرایندهای دستی.',
          stack: ['PHP', 'Laravel', 'MySQL', 'CSS'],
        },
        {
          title: 'سامانه اتوماسیون بیمارستانی',
          description:
            'توسعه سیستم اتوماسیون بیمارستانی جهت یکپارچه‌سازی ثبت اطلاعات، مدیریت پرونده‌ها و بهینه‌سازی گردش کار بخش‌ها.',
          stack: ['C#', 'MySQL', 'CSS'],
        },
      ],
      skillsLabel: 'مهارت‌های نرم‌افزاری پایه',
      skills: ['C#', 'MySQL', 'PHP', 'Laravel', 'CSS'],
    },
    contact: {
      eyebrow: 'QUICK CONNECT // DIRECT CHANNELS',
      title: 'راه‌های ارتباط با من',
      subtitle:
        'برای مشاوره و طراحی معماری زیرساخت سازمانی، مجازی‌سازی و دیتاسنتر، پیاده‌سازی اکوسیستم مشاهده‌پذیری و NOC، سخت‌سازی امنیت و بکاپ، یا همکاری‌های ریموت و پروژه‌ای در دسترس هستم.',
      emailLabel: 'پست الکترونیک',
      phoneLabel: 'تلفن تماس',
      collaborationCardLabel: 'همکاری و دسترسی‌پذیری',
      collaborationCardTitle: 'همکاری ریموت، مشاوره و پروژه‌ای',
      collaborationCardDesc:
        'آماده همکاری دورکاری (Remote)، مشاوره معماری زیرساخت و دیتاسنتر، ارتقای پایداری و مشاهده‌پذیری سازمانی، و اجرای پروژه‌های تخصصی زیرساخت و اتوماسیون.',
      collaborationTags: ['ریموت / دورکاری', 'مشاوره معماری و NOC', 'پروژه‌ای و تحول زیرساخت'],
      copyAction: 'کپی',
      copiedFeedback: 'کپی شد',
      emailCopiedToast: 'نشانی ایمیل با موفقیت در حافظه کپی شد.',
      phoneCopiedToast: 'شماره تماس با موفقیت در حافظه کپی شد.',
      sendEmailAction: 'ارسال ایمیل',
      callAction: 'تماس مستقیم',
      socialsHeading: 'شبکه‌های اجتماعی و پیام‌رسان‌های بین‌المللی',
      domesticMessengersHeading: 'پیام‌رسان‌های داخلی (با شماره همراه)',
      domesticMessengersNote:
        'برای ارتباط در ایتا، بله یا روبیکا شماره همراه را کپی کرده یا نسخه وب را باز کنید.',
      openWebAppAction: 'نسخه وب',
      openProfileAction: 'مشاهده پروفایل',
      placeholderBadge: 'قابل تنظیم در config',
      responseNote: 'پاسخ‌گویی سریع از طریق تماس و شبکه‌های اجتماعی',
      cvSectionTitle: 'دریافت رزومه رسمی PDF (استاندارد داخلی و بین‌المللی ATS)',
      cvSectionDesc:
        'هر دو نسخه با فرمت تک‌ستونه استاندارد ۲۰۲۶، متن قابل جستجو و لینک‌های فعال برای بررسی مدیران فنی، تیم‌های منابع انسانی و سامانه‌های ATS آماده شده‌اند.',
      cvDownloadFaLabel: 'دانلود رزومه فارسی (PDF)',
      cvDownloadEnLabel: 'دانلود رزومه انگلیسی (ATS PDF)',
    },
    footer: {
      tagline: 'معماری جامع زیرساخت سازمانی، مجازی‌سازی، مشاهده‌پذیری (Observability)، امنیت و اتوماسیون',
      rights: 'تمامی حقوق برای علی کمال‌زاده محفوظ است.',
      builtWith: 'ساخته‌شده با Astro & Tailwind (Static SSG)',
      backToTop: 'بازگشت به بالا',
      systemStatus: 'ALL SYSTEMS OPERATIONAL',
    },
  },
  en: {
    meta: {
      title: 'Ali Kamalzadeh | Senior Infrastructure, Virtualization & Enterprise Observability Engineer',
      description:
        'Official portfolio of Ali Kamalzadeh — Senior Infrastructure, Virtualization & Enterprise Observability Engineer with 10+ years of experience designing, operating, and automating enterprise datacenters, networks, security, storage, disaster recovery, and 24/7 NOC operations.',
      ogLocale: 'en_US',
    },
    nav: {
      brandRole: 'INFRASTRUCTURE & OBSERVABILITY',
      links: [
        { href: '#specializations', label: 'Capabilities' },
        { href: '#case-studies', label: 'Architectures' },
        { href: '#experience', label: 'Experience' },
        { href: '#certifications', label: 'Credentials' },
        { href: '#contact', label: 'Quick Connect' },
      ],
      switchLangLabel: 'Switch language to Persian',
      switchLangShort: 'فارسی',
      themeToggleLabel: 'Toggle Light / Dark theme',
      statusText: 'Systems Nominal',
      menuLabel: 'Toggle navigation menu',
    },
    hero: {
      eyebrow: 'ENTERPRISE INFRASTRUCTURE // OBSERVABILITY & IAC // 2027',
      name: 'Ali Kamalzadeh',
      headline:
        'Senior Infrastructure, Virtualization & Enterprise Observability Engineer',
      bio: 'Over a decade of end-to-end engineering experience designing, operating, and scaling mission-critical enterprise infrastructure—spanning physical datacenter compute, virtualization, resilient storage, and perimeter network security through full-stack observability, 24/7 NOC operations, disaster recovery, and automated lifecycle governance under strict zero-SPOF and SLA commitments.',
      collaborationLabel: 'Collaboration',
      collaborationMode: 'Remote Collaboration, Infrastructure Advisory & Project-Based',
      availability: 'Open to enterprise infrastructure architecture, observability, virtualization & operational transformation engagements',
      currentCompanyLabel: 'Currently (Full-time)',
      currentCompanyName: 'Mahbang Fanavari-haye Pars (Skyroom)',
      currentCompanyRole: 'Enterprise Virtualization, Observability & NOC',
      primaryCta: 'Quick Connect',
      secondaryCta: 'View Architectures',
      printCta: 'Print Page',
      downloadCvPrimaryCta: 'Download Resume (PDF)',
      downloadCvAltCta: 'Persian PDF',
      quickStats: [
        { value: '10+', label: 'Years in IT & Technology' },
        { value: '99.98%', label: 'Enterprise SLA Compliance' },
        { value: '0-SPOF', label: 'Zero Single Point of Failure Mindset' },
      ],
      valueBadges: [
        {
          label: 'Resilient Architecture',
          value: 'End-to-End Datacenter, Virtualization & Zero-SPOF HA',
        },
        {
          label: 'Full-Stack Observability',
          value: 'Enterprise Telemetry, Log Pipelines & 24/7 NOC Ops',
        },
        {
          label: 'Automation & Continuity',
          value: 'IaC Lifecycle Governance, Security Hardening & DR',
        },
      ],
      nocPanel: {
        title: 'Enterprise Telemetry & Architecture Console',
        environment: 'PROD // ENTERPRISE-NOC',
        liveLabel: 'OPERATIONAL',
        uptimeLabel: 'Uptime',
        latencyLabel: 'Pipeline RTT',
        loadLabel: 'Cluster Load',
        nodes: [
          {
            id: 'obs',
            name: 'OBS-KAFKA-ELK',
            role: 'Kafka Log Pipeline, ELK & FortiGate',
            status: 'ZERO-DROP',
            uptime: '99.98%',
            latency: '1.2ms',
            load: '31%',
            metrics: [
              { label: 'Kafka Ingestion Buffer', value: '0 Drops', percent: 99 },
              { label: 'FortiGate & iLO Syslog', value: 'Isolated', percent: 96 },
              { label: 'Kibana Dashboards-as-Code', value: 'Git-Synced', percent: 100 },
            ],
            sparkline: [32, 36, 35, 41, 39, 43, 45, 42, 47, 44, 46, 45],
          },
          {
            id: 'virt',
            name: 'VSPHERE-HPE-HA',
            role: 'vSphere / vSAN & Hardened Veeam',
            status: 'ZERO-SPOF',
            uptime: '99.98%',
            latency: '0.7ms',
            load: '42%',
            metrics: [
              { label: 'vSphere HA / DRS & vSAN', value: 'Balanced', percent: 88 },
              { label: 'HPE Gen9/10 iLO & RAID', value: 'Healthy', percent: 98 },
              { label: 'Hardened Veeam Immutable', value: 'DR Verified', percent: 100 },
            ],
            sparkline: [46, 50, 49, 54, 53, 56, 54, 58, 57, 60, 58, 59],
          },
          {
            id: 'iac',
            name: 'IAC-TERRAFORM',
            role: 'Terraform, Terrakube & Ansible IaC',
            status: 'CONVERGED',
            uptime: '100.0%',
            latency: '0.4ms',
            load: '19%',
            metrics: [
              { label: 'Terraform + Terrakube', value: '0 Drift', percent: 100 },
              { label: 'Ansible Hardening Roles', value: 'Enforced', percent: 97 },
              { label: 'PowerCLI 7 Audit Jobs', value: 'Automated', percent: 95 },
            ],
            sparkline: [20, 22, 25, 24, 28, 27, 26, 30, 29, 27, 31, 28],
          },
        ],
        logTitle: 'Live Pipeline & Cluster Telemetry Stream',
        logs: [
          { time: '00:01', level: 'OK', message: 'Kafka -> Logstash -> ELK pipeline healthy (FortiGate & HPE iLO)' },
          { time: '00:04', level: 'INFO', message: 'Kibana Saved Objects NDJSON synced via Git CI/CD' },
          { time: '00:09', level: 'OK', message: 'vSphere HA/DRS & Hardened Veeam immutable repo verified' },
        ],
      },
    },
    specializations: {
      eyebrow: 'ENTERPRISE CAPABILITIES // BENTO ARCHITECTURE',
      title: 'Core Infrastructure & Observability Domains',
      subtitle:
        'A holistic, multi-layer approach to enterprise infrastructure engineering—spanning physical compute, networking, virtualization, storage, deep observability, security hardening, and full lifecycle automation.',
      items: [
        {
          id: 'monitoring-noc',
          icon: 'monitoring',
          code: 'MOD-01',
          title: 'Full-Stack Observability & 24/7 NOC Operations',
          subtitle: 'Enterprise Telemetry, Log Pipelines & Incident Response',
          description:
            'Architecting and operating end-to-end observability ecosystems across metrics, logs, and hardware telemetry—eliminating alert fatigue, preventing log ingestion drops, codifying NOC dashboards, and continuously driving down MTTR and MTTD.',
          highlights: ['Kafka-Buffered ELK', 'Zabbix & Prometheus', 'Dashboard-as-Code', 'MTTR / MTTD Reduction'],
          metricLabel: 'INGESTION',
          metricValue: 'ZERO-DROP',
          span: 'wide',
        },
        {
          id: 'virtualization',
          icon: 'virtualization',
          code: 'MOD-02',
          title: 'Enterprise Virtualization & Datacenter Compute',
          subtitle: 'Virtualization Clusters, Compute & Server Hardware',
          description:
            'Engineering, scaling, and maintaining mission-critical virtualization clusters and physical server fleets with zero-downtime High Availability (HA/DRS), proactive hardware lifecycle telemetry, capacity planning, and zero-SPOF resilience.',
          highlights: ['vCenter / ESXi / vSAN', 'HPE ProLiant & iLO', 'Zero-SPOF HA/DRS'],
          metricLabel: 'SLA',
          metricValue: '99.98%',
          span: 'normal',
        },
        {
          id: 'infrastructure',
          icon: 'infrastructure',
          code: 'MOD-03',
          title: 'Enterprise Storage, Backup & Business Continuity',
          subtitle: 'Storage Resilience, Hardened Backup & DR',
          description:
            'Designing and governing enterprise storage arrays, ransomware-resilient immutable backup architectures, zero-disruption platform upgrades, RPO/RTO optimization, and recurring Disaster Recovery drills to safeguard business continuity.',
          highlights: ['Hardened Veeam', 'Immutable Repos', 'RPO/RTO Optimization', 'DR Drills'],
          metricLabel: 'RESILIENCE',
          metricValue: 'IMMUTABLE',
          span: 'normal',
        },
        {
          id: 'devops',
          icon: 'devops',
          code: 'MOD-04',
          title: 'Automation, IaC & Modern Operations Engineering',
          subtitle: 'Infrastructure as Code, Configuration & CI/CD',
          description:
            'Transforming manual, error-prone infrastructure operations into auditable, Git-tracked workflows—spanning automated provisioning, configuration drift elimination, programmatic datacenter auditing, and continuous delivery pipelines.',
          highlights: ['Terraform & Terrakube', 'Ansible Playbooks', 'PowerCLI & PS 7', 'Git-Tracked Infra'],
          metricLabel: 'DELIVERY',
          metricValue: 'IAC / GITOPS',
          span: 'wide',
        },
        {
          id: 'networking',
          icon: 'networking',
          code: 'MOD-05',
          title: 'Enterprise Networking, Firewalls & Security',
          subtitle: 'Core/Edge Networking, NGFW & Hardening',
          description:
            'Architecting, securing, and operating enterprise networks, next-generation perimeter firewalls, core/access routing and switching, isolated security log parsing pipelines, and defense-in-depth hardening baselines.',
          highlights: ['FortiGate NGFW', 'Isolated Syslog Collectors', 'Network Hardening', 'CEH / Network+'],
          metricLabel: 'SECURITY',
          metricValue: 'HARDENED',
          span: 'normal',
        },
        {
          id: 'sysadmin',
          icon: 'sysadmin',
          code: 'MOD-06',
          title: 'Systems Operations, Containers, ITSM & AIOps',
          subtitle: 'Linux/Windows Fleets, Containers, ITSM & AIOps',
          description:
            'Comprehensive administration of Linux and Windows server estates, containerization and orchestration platforms, structured IT Service Management (ITSM), technical governance, and AI-assisted operational triage (AIOps).',
          highlights: ['Docker & K8s', 'GitLab CI/CD & ArgoCD', 'ITSM & Linux/Windows', 'AIOps'],
          metricLabel: 'PIPELINE',
          metricValue: 'ZERO-DRIFT',
          span: 'normal',
        },
      ],
    },
    skills: {
      eyebrow: 'GRANULAR TECHNICAL INVENTORY',
      title: 'Categorized Enterprise Technical Stack',
      subtitle:
        'High-granularity stack taxonomy across five core infrastructure domains built for rapid technical review by CTOs and Infrastructure Directors.',
      filters: [
        { id: 'all', label: 'All Domains' },
        { id: 'observability', label: 'Observability & Telemetry' },
        { id: 'virtualization', label: 'Virtualization & Compute' },
        { id: 'automation', label: 'Automation & IaC' },
        { id: 'storage', label: 'Storage, Backup & DR' },
        { id: 'networking', label: 'Networking & Security' },
      ],
    },
    slaTool: {
      eyebrow: 'NOC UTILITY // SLA & UPTIME BUDGET',
      title: 'Interactive SLA & Downtime Budget Calculator',
      subtitle:
        'Select a target availability tier to inspect exact allowable downtime budgets and the enterprise architecture required.',
      tierLabel: 'Select SLA Tier',
      dailyLabel: 'Max Daily Downtime',
      monthlyLabel: 'Max Monthly Downtime',
      yearlyLabel: 'Max Yearly Downtime',
      architectureLabel: 'Recommended Architecture',
      tiers: [
        {
          id: '99.9',
          sla: '99.9%',
          badge: 'THREE NINES',
          daily: '1m 26s',
          monthly: '43m 50s',
          yearly: '8h 45m 57s',
          architecture:
            'Continuous Zabbix/Prometheus/Grafana observability, centralized log buffering, and scheduled Veeam backups.',
        },
        {
          id: '99.95',
          sla: '99.95%',
          badge: 'PRODUCTION STD',
          daily: '43s',
          monthly: '21m 55s',
          yearly: '4h 22m 58s',
          architecture:
            'VMware vSphere HA/DRS on HPE ProLiant nodes, automated iLO/RAID monitoring, and documented NOC incident runbooks.',
        },
        {
          id: '99.98',
          sla: '99.98%',
          badge: 'ENTERPRISE TARGET',
          daily: '17.3s',
          monthly: '8m 46s',
          yearly: '1h 45m 12s',
          architecture:
            'Zero-SPOF compute/network topology, Kafka-buffered ELK log pipeline, Hardened Veeam immutable repos, and periodic DR drills.',
        },
        {
          id: '99.99',
          sla: '99.99%',
          badge: 'FOUR NINES',
          daily: '8.6s',
          monthly: '4m 23s',
          yearly: '52m 36s',
          architecture:
            'Active-Active compute pools, redundant vSAN/SAN storage, Terraform/Ansible IaC convergence, and automated zero-touch failover.',
        },
      ],
    },
    experience: {
      eyebrow: 'OPERATIONAL TIMELINE',
      title: 'Professional Experience',
      subtitle:
        'Over a decade of engineering progression—from enterprise IT, network, and systems administration to end-to-end production infrastructure architecture, virtualization, observability, and automation.',
      currentBadge: 'Active',
      items: [
        {
          id: 'skyroom',
          role: 'Senior Infrastructure, Virtualization & Observability (NOC) Engineer',
          company: 'Mahbang Fanavari-haye Pars (Skyroom)',
          employmentType: 'Full-time',
          period: 'Oct 2023 – Present (3 Years Production)',
          location: 'Full-time (Enterprise NOC & Infra)',
          active: true,
          summary:
            'End-to-end design, operation, and scaling of Skyroom’s mission-critical production infrastructure—spanning full-stack observability & 24/7 NOC leadership, virtualization & datacenter hardware fleets, storage & disaster recovery, perimeter network telemetry, and lifecycle automation.',
          bullets: [
            'Architected and operated end-to-end observability & telemetry ecosystems (Zabbix, Prometheus, Grafana, Apache Kafka, ELK Stack) with isolated Syslog Collectors for FortiGate NGFW & HPE iLO, and Dashboard-as-Code via Kibana Saved Objects API & Git-versioned NDJSON.',
            'Engineered zero-downtime VMware vSphere (vCenter, ESXi, vSAN) HA/DRS clusters on HPE ProLiant Gen9/Gen10 servers with proactive iLO/RAID telemetry, Hardened Veeam Backup & Replication immutable repositories, major version upgrades, and recurring DR drills.',
            'Automated infrastructure provisioning, security hardening, and datacenter auditing via Terraform, Terrakube, Ansible, and PowerShell 7 / PowerCLI—eliminating configuration drift, sustaining 99.98% SLA compliance, and significantly reducing MTTR/MTTD.',
          ],
          tags: [
            'Observability & NOC',
            'Kafka + ELK',
            'Zabbix / Prometheus / Grafana',
            'VMware vSphere / vSAN',
            'HPE ProLiant & iLO',
            'Hardened Veeam & DR',
            'FortiGate NGFW',
            'Terraform / Ansible / PowerCLI',
          ],
        },
        {
          id: 'nasr',
          role: 'IT & Network Officer | Zahedan Grade-Separated Intersections Project',
          company: 'Nasr Institute, Mashhad',
          employmentType: 'Full-time',
          period: 'Oct 2021 – Present',
          location: 'Operational & Project IT',
          active: true,
          summary:
            'Managed IT infrastructure and network operations for the Zahedan Grade-Separated Intersections project while digitizing and standardizing engineering records.',
          bullets: [
            'Directed IT infrastructure, network connectivity, and field technical operations for the Zahedan Grade-Separated Intersections project.',
            'Digitized, indexed, and standardized technical documents and operational records for reliable retrieval.',
            'Maintained consistent network stability and rapid troubleshooting across project teams.',
          ],
          tags: ['IT Operations', 'Enterprise Networking', 'Documentation', 'Digitization'],
        },
        {
          id: 'bar-association',
          role: 'IT Infrastructure & Network Specialist',
          company: 'Neyshabur County Bar Association',
          employmentType: 'Part-time',
          period: 'Nov 2015 – Present',
          location: 'Infrastructure & ITSM',
          active: true,
          summary:
            'Long-term stewardship of organizational IT infrastructure, local network operations, IT service management (ITSM), and technical support.',
          bullets: [
            'Managed core server infrastructure, local network stability, and access security policies.',
            'Operated IT service management (ITSM) workflows and preventive maintenance schedules.',
            'Delivered hardware upgrade guidance, backup oversight, and rapid incident resolution.',
          ],
          tags: ['IT Infrastructure', 'Networking', 'ITSM', 'Technical Support'],
        },
      ],
    },
    education: {
      eyebrow: 'ACADEMIC FOUNDATION',
      title: 'Education & Academic Projects',
      subtitle:
        'A software engineering degree that powers clean scripting, REST API integrations, database fluency, and an Infrastructure-as-Code engineering approach.',
      degree: 'B.Sc. in Computer Engineering – Software',
      institution: 'Esfarayen University of Technology',
      period: 'Jan 2018 – Jun 2021',
      projectsHeading: 'Key Academic Projects',
      projects: [
        {
          title: 'University Smart-Management System',
          description:
            'Designed and built a smart university management platform focused on administrative workflow automation and streamlined institutional operations.',
          stack: ['PHP', 'Laravel', 'MySQL', 'CSS'],
        },
        {
          title: 'Hospital Automation System',
          description:
            'Developed a hospital automation system to centralize records, simplify departmental processes, and improve data accuracy.',
          stack: ['C#', 'MySQL', 'CSS'],
        },
      ],
      skillsLabel: 'Software Engineering Foundations',
      skills: ['C#', 'MySQL', 'PHP', 'Laravel', 'CSS'],
    },
    contact: {
      eyebrow: 'QUICK CONNECT // DIRECT CHANNELS',
      title: 'Get in Touch',
      subtitle:
        'Available for enterprise infrastructure & datacenter consulting, virtualization, full-stack observability & NOC architecture, security & DR hardening, and remote or project-based engagements.',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      collaborationCardLabel: 'Collaboration & Availability',
      collaborationCardTitle: 'Remote, Advisory & Project-Based',
      collaborationCardDesc:
        'Available for remote engagements, enterprise infrastructure & datacenter consulting, observability and resilience engineering, and modernization projects.',
      collaborationTags: ['Remote Ready', 'Infra & NOC Advisory', 'Architecture & Automation'],
      copyAction: 'Copy',
      copiedFeedback: 'Copied',
      emailCopiedToast: 'Email address copied to clipboard.',
      phoneCopiedToast: 'Phone number copied to clipboard.',
      sendEmailAction: 'Send Email',
      callAction: 'Call Now',
      socialsHeading: 'Global Profiles & Direct Messaging',
      domesticMessengersHeading: 'Iranian Messengers (Via Mobile Number)',
      domesticMessengersNote:
        'Copy the mobile number or open the web app to connect on Eitaa, Bale, or Rubika.',
      openWebAppAction: 'Web App',
      openProfileAction: 'Open Profile',
      placeholderBadge: 'Update in config',
      responseNote: 'Fast response via phone call & social networks',
      cvSectionTitle: 'Official Resume (PDF)',
      cvSectionDesc: 'ATS-friendly single-column 2026 format with searchable text and active links.',
      cvDownloadFaLabel: 'Persian Resume (PDF)',
      cvDownloadEnLabel: 'English Resume (ATS PDF)',
    },
    footer: {
      tagline: 'End-to-End Enterprise Infrastructure, Virtualization, Observability, Security & Automation',
      rights: 'All rights reserved — Ali Kamalzadeh.',
      builtWith: 'Built with Astro & Tailwind (Static SSG)',
      backToTop: 'Back to top',
      systemStatus: 'ALL SYSTEMS OPERATIONAL',
    },
  },
};

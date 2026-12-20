export type Locale = 'fa' | 'en';

export type SpecializationIcon =
  | 'monitoring'
  | 'infrastructure'
  | 'virtualization'
  | 'networking'
  | 'sysadmin'
  | 'devops';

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
  category: 'infra' | 'operations' | 'dev';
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
    quickStats: { value: string; label: string }[];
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
    filters: { id: 'all' | 'infra' | 'operations' | 'dev'; label: string }[];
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
 * Update GitHub and Telegram placeholders here whenever ready.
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

export const skillTags: SkillTag[] = [
  { name: 'Zabbix (Enterprise Monitoring)', category: 'operations' },
  { name: 'Prometheus', category: 'operations' },
  { name: 'Grafana', category: 'operations' },
  { name: 'ELK Stack (Elasticsearch / Logstash / Kibana)', category: 'operations' },
  { name: 'Network Operations Center (NOC)', category: 'operations' },
  { name: 'VMware vCenter & ESXi', category: 'infra' },
  { name: 'VMware vSAN', category: 'infra' },
  { name: 'Virtualization (VCP-DCV)', category: 'infra' },
  { name: 'Storage Virtualization', category: 'infra' },
  { name: 'HPE ProLiant Servers & iLO', category: 'infra' },
  { name: 'Infrastructure', category: 'infra' },
  { name: 'Networking (CompTIA Network+)', category: 'infra' },
  { name: 'Docker', category: 'infra' },
  { name: 'Kubernetes (K8s)', category: 'infra' },
  { name: 'GitLab CI/CD & ArgoCD (GitOps)', category: 'operations' },
  { name: 'CEH / Network Security', category: 'operations' },
  { name: 'AI for DevOps (AIOps)', category: 'operations' },
  { name: 'IT Management', category: 'operations' },
  { name: 'IT Service Management', category: 'operations' },
  { name: 'Help Desk Support', category: 'operations' },
  { name: 'Technical Support', category: 'operations' },
  { name: 'C#', category: 'dev' },
  { name: 'PHP', category: 'dev' },
  { name: 'Laravel', category: 'dev' },
  { name: 'MySQL', category: 'dev' },
  { name: 'CSS', category: 'dev' },
];

export const profileContent: Record<Locale, LocaleContent> = {
  fa: {
    meta: {
      title: 'علی کمال‌زاده | مهندس زیرساخت، مجازی‌سازی و متخصص مانیتورینگ (NOC)',
      description:
        'پورتفولیو رسمی علی کمال‌زاده — مهندس زیرساخت و مجازی‌سازی، متخصص مانیتورینگ، مرکز عملیات شبکه (NOC) و مدیریت سیستم؛ آماده همکاری ریموت و مشاوره تخصصی زیرساخت.',
      ogLocale: 'fa_IR',
    },
    nav: {
      brandRole: 'INFRASTRUCTURE & NOC',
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
      eyebrow: 'NOC // TELEMETRY & INFRASTRUCTURE // 2027',
      name: 'علی کمال‌زاده',
      headline: 'مهندس زیرساخت و مجازی‌سازی | متخصص مانیتورینگ | NOC و سیس‌ادمین',
      bio: 'طراحی، پایش و نگهداشت زیرساخت‌های پایدار، کلاسترهای مجازی‌سازی، سامانه‌های ذخیره‌سازی و جریان‌های مرکز عملیات شبکه (NOC) با تمرکز بر دسترس‌پذیری بالا، پاسخ سریع به رخدادها و مستندسازی دقیق.',
      collaborationLabel: 'مدل همکاری',
      collaborationMode: 'همکاری ریموت، مشاوره تخصصی زیرساخت و پروژه‌ای',
      availability: 'آماده همکاری و مشاوره در پروژه‌های زیرساخت و NOC',
      currentCompanyLabel: 'فعالیت فعلی (تمام‌وقت)',
      currentCompanyName: 'شرکت مهبانگ فناوری‌های پارس (اسکای‌روم)',
      currentCompanyRole: 'مجازی‌سازی و مانیتورینگ (NOC)',
      primaryCta: 'ارتباط سریع',
      secondaryCta: 'مشاهده تخصص‌ها',
      printCta: 'نسخه چاپی / PDF',
      quickStats: [
        { value: '+10', label: 'سال تجربه فناوری اطلاعات و تکنولوژی' },
        { value: '24/7', label: 'رویکرد پایش و واکنش NOC' },
        { value: '99.9%', label: 'تمرکز بر دسترس‌پذیری و SLA' },
      ],
      nocPanel: {
        title: 'کنسول تله‌متری زیرساخت',
        environment: 'PROD // REMOTE-NOC',
        liveLabel: 'عملیاتی',
        uptimeLabel: 'پایداری',
        latencyLabel: 'تأخیر',
        loadLabel: 'بار پردازشی',
        nodes: [
          {
            id: 'noc',
            name: 'NOC-MON-01',
            role: 'پایش، هشداردهی و داشبوردها',
            status: 'HEALTHY',
            uptime: '99.98%',
            latency: '1.4ms',
            load: '28%',
            metrics: [
              { label: 'Alert Pipeline', value: 'Active', percent: 96 },
              { label: 'SLA Compliance', value: '99.98%', percent: 99 },
              { label: 'Incident MTTR', value: 'Low', percent: 88 },
            ],
            sparkline: [32, 36, 34, 42, 40, 38, 44, 41, 46, 43, 45, 42],
          },
          {
            id: 'virt',
            name: 'VSPHERE-CL-02',
            role: 'کلاستر مجازی‌سازی و ذخیره‌سازی',
            status: 'OPTIMAL',
            uptime: '99.95%',
            latency: '0.8ms',
            load: '41%',
            metrics: [
              { label: 'Compute Pool', value: 'Balanced', percent: 74 },
              { label: 'Storage I/O', value: 'Healthy', percent: 86 },
              { label: 'Backup & DR', value: 'Verified', percent: 100 },
            ],
            sparkline: [48, 52, 50, 56, 54, 58, 55, 61, 59, 62, 58, 60],
          },
          {
            id: 'net',
            name: 'CORE-NET-03',
            role: 'عملیات شبکه و پایداری لینک‌ها',
            status: 'STABLE',
            uptime: '99.99%',
            latency: '2.1ms',
            load: '22%',
            metrics: [
              { label: 'Core Links', value: 'Up', percent: 100 },
              { label: 'Packet Loss', value: '0.00%', percent: 99 },
              { label: 'Throughput', value: 'Nominal', percent: 79 },
            ],
            sparkline: [22, 24, 28, 25, 31, 29, 27, 33, 30, 28, 32, 29],
          },
        ],
        logTitle: 'گزارش وضعیت سرویس‌ها',
        logs: [
          { time: '00:01', level: 'OK', message: 'Zabbix & Grafana telemetry pipelines synchronized' },
          { time: '00:04', level: 'INFO', message: 'Virtualization cluster & storage health verified' },
          { time: '00:09', level: 'OK', message: 'NOC escalation & SLA uptime reports nominal' },
        ],
      },
    },
    specializations: {
      eyebrow: 'CORE CAPABILITIES // BENTO ARCHITECTURE',
      title: 'حوزه‌های تخصصی کلیدی',
      subtitle:
        'ترکیبی متوازن از عملیات زیرساخت، مجازی‌سازی، مانیتورینگ دقیق و اتوماسیون برای حفظ تداوم و مقیاس‌پذیری سرویس‌ها.',
      items: [
        {
          id: 'monitoring-noc',
          icon: 'monitoring',
          code: 'MOD-01',
          title: 'مانیتورینگ و مرکز عملیات شبکه',
          subtitle: 'Monitoring & NOC',
          description:
            'طراحی قواعد هشداردهی هوشمند، ساخت داشبوردهای عملیاتی، مدیریت و واکنش سریع به رخدادها و تهیه گزارش‌های دقیق دسترس‌پذیری و SLA.',
          highlights: ['هشداردهی هوشمند', 'داشبوردهای عملیاتی', 'واکنش به رخداد', 'گزارش Uptime و SLA'],
          metricLabel: 'SLA FOCUS',
          metricValue: '99.9%+',
          span: 'wide',
        },
        {
          id: 'infrastructure',
          icon: 'infrastructure',
          code: 'MOD-02',
          title: 'زیرساخت',
          subtitle: 'Infrastructure',
          description:
            'مدیریت سخت‌افزار سرورها، سامانه‌های ذخیره‌سازی، عملیات دیتاسنتر، طراحی معماری دسترس‌پذیری بالا و مستندسازی استاندارد زیرساخت.',
          highlights: ['سخت‌افزار سرور', 'سامانه‌های ذخیره‌سازی', 'عملیات دیتاسنتر', 'HA و مستندسازی'],
          metricLabel: 'ARCH',
          metricValue: 'HA / DC',
          span: 'normal',
        },
        {
          id: 'virtualization',
          icon: 'virtualization',
          code: 'MOD-03',
          title: 'مجازی‌سازی',
          subtitle: 'Virtualization',
          description:
            'پیاده‌سازی و اداره مجازی‌سازی پردازش و ذخیره‌سازی، مدیریت کلاسترها، برنامه‌ریزی پشتیبان‌گیری و بازیابی از بحران (DR).',
          highlights: ['مجازی‌سازی پردازش و ذخیره', 'مدیریت کلاستر', 'پشتیبان‌گیری و DR'],
          metricLabel: 'CLUSTER',
          metricValue: 'COMPUTE+SAN',
          span: 'normal',
        },
        {
          id: 'networking',
          icon: 'networking',
          code: 'MOD-04',
          title: 'شبکه',
          subtitle: 'Networking',
          description:
            'مدیریت عملیات روزمره شبکه، مفاهیم مسیریابی و سوئیچینگ، عیب‌یابی ساختاری و پایش مداوم پایداری ارتباطات.',
          highlights: ['عملیات شبکه', 'مسیریابی و سوئیچینگ', 'عیب‌یابی', 'پایش پایداری'],
          metricLabel: 'LINK',
          metricValue: 'STABLE',
          span: 'wide',
        },
        {
          id: 'sysadmin',
          icon: 'sysadmin',
          code: 'MOD-05',
          title: 'سیس‌ادمینی',
          subtitle: 'System Administration',
          description:
            'راه‌اندازی و استقرار سرورها، نگهداشت سیستم‌عامل‌ها، مدیریت خدمات فناوری اطلاعات (ITSM) و پشتیبانی فنی و هلپ‌دسک.',
          highlights: ['استقرار سرور', 'نگهداشت سیستم‌عامل', 'مدیریت خدمات IT', 'پشتیبانی فنی و هلپ‌دسک'],
          metricLabel: 'OPS',
          metricValue: 'ITSM',
          span: 'normal',
        },
        {
          id: 'devops',
          icon: 'devops',
          code: 'MOD-06',
          title: 'دوواپس و اتوماسیون',
          subtitle: 'DevOps & Automation',
          description:
            'راه‌اندازی خطوط CI/CD، خودکارسازی فرایندهای تکرارپذیر، رویکرد زیرساخت به‌مثابه کد (IaC) و جریان‌های مدرن استقرار.',
          highlights: ['خطوط CI/CD', 'اتوماسیون فرایندها', 'رویکرد IaC', 'استقرار مدرن'],
          metricLabel: 'PIPELINE',
          metricValue: 'AUTO',
          span: 'normal',
        },
      ],
    },
    skills: {
      eyebrow: 'TECHNICAL INVENTORY',
      title: 'مهارت‌ها و ابزارهای فنی',
      subtitle: 'دسته‌بندی مهارت‌های عملیاتی، زیرساختی و توسعه نرم‌افزار برای بررسی سریع.',
      filters: [
        { id: 'all', label: 'همه مهارت‌ها' },
        { id: 'infra', label: 'زیرساخت و شبکه' },
        { id: 'operations', label: 'NOC و مدیریت IT' },
        { id: 'dev', label: 'توسعه و دیتابیس' },
      ],
    },
    slaTool: {
      eyebrow: 'NOC UTILITY // SLA & UPTIME BUDGET',
      title: 'محاسبه‌گر تعاملی سطح دسترس‌پذیری (SLA)',
      subtitle: 'سطح پایداری مورد نظر سرویس خود را انتخاب کنید تا بودجه قطعی مجاز و معماری پیشنهادی زیرساخت را ببینید.',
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
          architecture: 'پایش پیوسته Zabbix/Grafana، هشداردهی سریع و پشتیبان‌گیری منظم روزانه.',
        },
        {
          id: '99.95',
          sla: '99.95%',
          badge: 'PRODUCTION STD',
          daily: '43s',
          monthly: '21m 55s',
          yearly: '4h 22m 58s',
          architecture: 'کلاستر مجازی‌سازی HA، دو مسیر شبکه افزونه و فرایند مستند Incident Response در NOC.',
        },
        {
          id: '99.99',
          sla: '99.99%',
          badge: 'FOUR NINES',
          daily: '8.6s',
          monthly: '4m 23s',
          yearly: '52m 36s',
          architecture: 'معماری Active-Active، ذخیره‌سازی افزونه SAN/Storage، Failover خودکار و تست دوره‌ای DR.',
        },
        {
          id: '99.999',
          sla: '99.999%',
          badge: 'FIVE NINES',
          daily: '0.86s',
          monthly: '26.3s',
          yearly: '5m 15s',
          architecture: 'توزیع چند-سایت (Multi-DC)، پایش تله‌متری لحظه‌ای ۲۴/۷ و خودکارسازی کامل بازیابی بدون دخالت دستی.',
        },
      ],
    },
    experience: {
      eyebrow: 'OPERATIONAL TIMELINE',
      title: 'سوابق شغلی و تجربیات حرفه‌ای',
      subtitle:
        'مسیر حرفه‌ای از پشتیبانی و عملیات شبکه تا مهندسی زیرساخت، مجازی‌سازی و مرکز عملیات شبکه در محیط‌های سازمانی.',
      currentBadge: 'فعال',
      items: [
        {
          id: 'skyroom',
          role: 'متخصص مجازی‌سازی و مانیتورینگ (NOC) | مهندس زیرساخت',
          company: 'شرکت مهبانگ فناوری‌های پارس (اسکای‌روم)',
          employmentType: 'تمام‌وقت',
          period: 'مهر ۱۴۰۲ – اکنون (۳ سال تجربه تا امروز)',
          location: 'همکاری تمام‌وقت (Production NOC)',
          active: true,
          summary:
            'سه سال تجربه عملی مستمر در محیط Production اسکای‌روم؛ از مانیتورینگ تخصصی تا راهبری مجازی‌سازی VMware، ذخیره‌سازی vSAN، سرورهای HP و پایش چندلایه در سناریوهای عملیاتی متنوع.',
          bullets: [
            'پیاده‌سازی و راهبری پایش جامع زیرساخت، متریک‌ها و لاگ‌ها با Zabbix، Prometheus، Grafana و ELK Stack روی طیف گسترده‌ای از دیوایس‌ها و سرویس‌ها',
            'مدیریت و نگهداشت کلاسترهای مجازی‌سازی VMware (vCenter، ESXi و vSAN) و پایش سلامت سخت‌افزاری سرورهای HP (HPE ProLiant / iLO) و سامانه‌های ذخیره‌سازی',
            'راهبری جریان‌های کاری مرکز عملیات شبکه (NOC)، واکنش ساختارمند به رخدادها، تحلیل ریشه‌ای خطاها و ارائه گزارش‌های پایداری و SLA',
          ],
          tags: ['Zabbix', 'Prometheus', 'Grafana', 'ELK Stack', 'vCenter / ESXi', 'vSAN', 'HPE Servers', 'NOC'],
        },
        {
          id: 'nasr',
          role: 'مسئول فناوری اطلاعات و شبکه | پروژه تقاطع‌های غیرهمسطح زاهدان',
          company: 'مؤسسه نصر مشهد (Nasr Institute, Mashhad)',
          employmentType: 'تمام‌وقت',
          period: 'مهر ۱۴۰۰ – اکنون (Oct 2021 – Present)',
          location: 'مشهد، ایران',
          active: true,
          summary:
            'مدیریت عملیات فناوری اطلاعات و شبکه پروژه تقاطع‌های غیرهمسطح زاهدان همراه با استانداردسازی و دیجیتال‌سازی مستندات پروژه.',
          bullets: [
            'مدیریت و راهبری عملیات فناوری اطلاعات و زیرساخت شبکه پروژه تقاطع‌های غیرهمسطح زاهدان',
            'دیجیتال‌سازی، سازمان‌دهی و استانداردسازی اسناد، سوابق و مستندات فنی پروژه',
            'تضمین پایداری ارتباطات و ارائه پشتیبانی فنی مداوم به تیم‌های اجرایی پروژه',
          ],
          tags: ['IT Operations', 'Networking', 'Documentation', 'Digitization'],
        },
        {
          id: 'bar-association',
          role: 'متخصص فناوری اطلاعات و شبکه',
          company: 'کانون وکلای شهرستان نیشابور (Neyshabur County Bar Association)',
          employmentType: 'پاره‌وقت',
          period: 'آبان ۱۳۹۴ – اکنون (Nov 2015 – Present)',
          location: 'نیشابور، ایران',
          active: true,
          summary:
            'مدیریت پیوسته زیرساخت فناوری اطلاعات، عملیات شبکه، مدیریت خدمات IT و پشتیبانی فنی سازمان.',
          bullets: [
            'مدیریت زیرساخت فناوری اطلاعات و پایداری شبکه داخلی سازمان',
            'اجرای فرایندهای مدیریت خدمات فناوری اطلاعات (ITSM) و نگهداشت سیستم‌ها',
            'ارائه پشتیبانی فنی، عیب‌یابی سریع و مشاوره ارتقای تجهیزات فناوری اطلاعات',
          ],
          tags: ['IT Infrastructure', 'Networking', 'ITSM', 'Technical Support'],
        },
      ],
    },
    education: {
      eyebrow: 'ACADEMIC FOUNDATION',
      title: 'تحصیلات و پروژه‌های دانشگاهی',
      subtitle: 'پایه مهندسی نرم‌افزار که به درک عمیق‌تر از اتوماسیون، پایگاه‌داده و یکپارچه‌سازی سیستم‌ها کمک کرده است.',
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
      skillsLabel: 'مهارت‌های فنی به کار رفته',
      skills: ['C#', 'MySQL', 'PHP', 'Laravel', 'CSS'],
    },
    contact: {
      eyebrow: 'QUICK CONNECT // DIRECT CHANNELS',
      title: 'ارتباط سریع و شبکه‌های حرفه‌ای',
      subtitle:
        'برای همکاری‌های زیرساختی، پروژه‌های مانیتورینگ و مجازی‌سازی یا تبادل نظر فنی، از طریق راه‌های زیر در دسترس هستم.',
      emailLabel: 'پست الکترونیک',
      phoneLabel: 'تلفن تماس',
      collaborationCardLabel: 'همکاری و دسترسی‌پذیری',
      collaborationCardTitle: 'همکاری ریموت، مشاوره و پروژه‌ای',
      collaborationCardDesc:
        'آماده همکاری دورکاری (Remote)، مشاوره معماری زیرساخت و مجازی‌سازی، راه‌اندازی مانیتورینگ و پروژه‌های پایداری NOC.',
      collaborationTags: ['ریموت / دورکاری', 'مشاوره زیرساخت', 'پروژه‌ای و NOC'],
      copyAction: 'کپی',
      copiedFeedback: 'کپی شد',
      emailCopiedToast: 'نشانی ایمیل با موفقیت در حافظه کپی شد.',
      phoneCopiedToast: 'شماره تماس با موفقیت در حافظه کپی شد.',
      sendEmailAction: 'ارسال ایمیل',
      callAction: 'تماس مستقیم',
      socialsHeading: 'شبکه‌های اجتماعی و پیام‌رسان‌های بین‌المللی',
      domesticMessengersHeading: 'پیام‌رسان‌های داخلی (با شماره همراه)',
      domesticMessengersNote: 'برای ارتباط در ایتا، بله یا روبیکا شماره همراه را کپی کرده یا نسخه وب را باز کنید.',
      openWebAppAction: 'نسخه وب',
      openProfileAction: 'مشاهده پروفایل',
      placeholderBadge: 'قابل تنظیم در config',
      responseNote: 'پاسخ‌گویی سریع از طریق تماس و شبکه‌های اجتماعی',
    },
    footer: {
      tagline: 'مهندسی زیرساخت، مجازی‌سازی و مرکز عملیات شبکه (NOC)',
      rights: 'تمامی حقوق برای علی کمال‌زاده محفوظ است.',
      builtWith: 'ساخته‌شده با Astro & Tailwind (Static SSG)',
      backToTop: 'بازگشت به بالا',
      systemStatus: 'ALL SYSTEMS OPERATIONAL',
    },
  },
  en: {
    meta: {
      title: 'Ali Kamalzadeh | Infrastructure & Virtualization Engineer | NOC & Monitoring',
      description:
        'Official portfolio of Ali Kamalzadeh — Infrastructure & Virtualization Engineer, Monitoring Specialist, NOC & Systems Administrator available for remote and project-based collaborations.',
      ogLocale: 'en_US',
    },
    nav: {
      brandRole: 'INFRASTRUCTURE & NOC',
      links: [
        { href: '#specializations', label: 'Specializations' },
        { href: '#case-studies', label: 'Case Studies' },
        { href: '#experience', label: 'Experience' },
        { href: '#certifications', label: 'Certifications' },
        { href: '#contact', label: 'Quick Connect' },
      ],
      switchLangLabel: 'Switch language to Persian',
      switchLangShort: 'فارسی',
      themeToggleLabel: 'Toggle Light / Dark theme',
      statusText: 'Systems Nominal',
      menuLabel: 'Toggle navigation menu',
    },
    hero: {
      eyebrow: 'NOC // TELEMETRY & INFRASTRUCTURE // 2027',
      name: 'Ali Kamalzadeh',
      headline: 'Infrastructure & Virtualization Engineer | Monitoring Specialist | NOC & Sysadmin',
      bio: 'Designing, monitoring, and operating resilient infrastructure, compute & storage virtualization clusters, and Network Operations Center (NOC) workflows with a sharp focus on high availability, rapid incident response, and clear documentation.',
      collaborationLabel: 'Collaboration',
      collaborationMode: 'Remote Collaboration, Infrastructure Advisory & Project-Based',
      availability: 'Open to remote infrastructure, virtualization & NOC engagements',
      currentCompanyLabel: 'Currently (Full-time)',
      currentCompanyName: 'Mahbang Fanavari-haye Pars (Skyroom)',
      currentCompanyRole: 'Virtualization & Monitoring (NOC)',
      primaryCta: 'Quick Connect',
      secondaryCta: 'Explore Capabilities',
      printCta: 'Print / PDF CV',
      quickStats: [
        { value: '10+', label: 'Years in IT & Technology' },
        { value: '24/7', label: 'NOC Monitoring & Incident Mindset' },
        { value: '99.9%', label: 'High-Availability & SLA Focus' },
      ],
      nocPanel: {
        title: 'Infrastructure Telemetry Console',
        environment: 'PROD // REMOTE-NOC',
        liveLabel: 'OPERATIONAL',
        uptimeLabel: 'Uptime',
        latencyLabel: 'Latency',
        loadLabel: 'Load',
        nodes: [
          {
            id: 'noc',
            name: 'NOC-MON-01',
            role: 'Alerting, Dashboards & SLA',
            status: 'HEALTHY',
            uptime: '99.98%',
            latency: '1.4ms',
            load: '28%',
            metrics: [
              { label: 'Alert Pipeline', value: 'Active', percent: 96 },
              { label: 'SLA Compliance', value: '99.98%', percent: 99 },
              { label: 'Incident MTTR', value: 'Low', percent: 88 },
            ],
            sparkline: [32, 36, 34, 42, 40, 38, 44, 41, 46, 43, 45, 42],
          },
          {
            id: 'virt',
            name: 'VSPHERE-CL-02',
            role: 'Virtualization & Storage Cluster',
            status: 'OPTIMAL',
            uptime: '99.95%',
            latency: '0.8ms',
            load: '41%',
            metrics: [
              { label: 'Compute Pool', value: 'Balanced', percent: 74 },
              { label: 'Storage I/O', value: 'Healthy', percent: 86 },
              { label: 'Backup & DR', value: 'Verified', percent: 100 },
            ],
            sparkline: [48, 52, 50, 56, 54, 58, 55, 61, 59, 62, 58, 60],
          },
          {
            id: 'net',
            name: 'CORE-NET-03',
            role: 'Network Ops & Link Stability',
            status: 'STABLE',
            uptime: '99.99%',
            latency: '2.1ms',
            load: '22%',
            metrics: [
              { label: 'Core Links', value: 'Up', percent: 100 },
              { label: 'Packet Loss', value: '0.00%', percent: 99 },
              { label: 'Throughput', value: 'Nominal', percent: 79 },
            ],
            sparkline: [22, 24, 28, 25, 31, 29, 27, 33, 30, 28, 32, 29],
          },
        ],
        logTitle: 'Service Telemetry Stream',
        logs: [
          { time: '00:01', level: 'OK', message: 'Zabbix & Grafana telemetry pipelines synchronized' },
          { time: '00:04', level: 'INFO', message: 'Virtualization cluster & storage health verified' },
          { time: '00:09', level: 'OK', message: 'NOC escalation & SLA uptime reports nominal' },
        ],
      },
    },
    specializations: {
      eyebrow: 'CORE CAPABILITIES // BENTO ARCHITECTURE',
      title: 'Core Specialization Areas',
      subtitle:
        'A disciplined blend of infrastructure engineering, virtualization, proactive observability, and modern automation to keep mission-critical services resilient.',
      items: [
        {
          id: 'monitoring-noc',
          icon: 'monitoring',
          code: 'MOD-01',
          title: 'Monitoring & NOC',
          subtitle: 'Observability & Incident Ops',
          description:
            'Alerting, real-time dashboards, structured incident response, and accurate uptime & SLA reporting across production environments.',
          highlights: ['Alerting', 'Dashboards', 'Incident Response', 'Uptime & SLA Reporting'],
          metricLabel: 'SLA FOCUS',
          metricValue: '99.9%+',
          span: 'wide',
        },
        {
          id: 'infrastructure',
          icon: 'infrastructure',
          code: 'MOD-02',
          title: 'Infrastructure',
          subtitle: 'Servers & Data Center',
          description:
            'Server hardware administration, storage systems, data center operations, high availability design, and thorough operational documentation.',
          highlights: ['Server Hardware', 'Storage Systems', 'Data Center Ops', 'HA & Documentation'],
          metricLabel: 'ARCH',
          metricValue: 'HA / DC',
          span: 'normal',
        },
        {
          id: 'virtualization',
          icon: 'virtualization',
          code: 'MOD-03',
          title: 'Virtualization',
          subtitle: 'Compute & Storage',
          description:
            'Compute and storage virtualization, cluster administration, capacity stewardship, and reliable backup & disaster recovery workflows.',
          highlights: ['Compute & Storage Virt', 'Cluster Admin', 'Backup & DR'],
          metricLabel: 'CLUSTER',
          metricValue: 'COMPUTE+SAN',
          span: 'normal',
        },
        {
          id: 'networking',
          icon: 'networking',
          code: 'MOD-04',
          title: 'Networking',
          subtitle: 'Routing & Stability',
          description:
            'Day-to-day network operations, routing & switching fundamentals, systematic troubleshooting, and continuous link stability monitoring.',
          highlights: ['Network Operations', 'Routing & Switching', 'Troubleshooting', 'Stability Monitoring'],
          metricLabel: 'LINK',
          metricValue: 'STABLE',
          span: 'wide',
        },
        {
          id: 'sysadmin',
          icon: 'sysadmin',
          code: 'MOD-05',
          title: 'System Administration',
          subtitle: 'Servers & ITSM',
          description:
            'Server deployment, operating system maintenance, IT service management (ITSM), and dependable technical & help desk support.',
          highlights: ['Server Deployment', 'OS Maintenance', 'IT Service Management', 'Technical & Help Desk'],
          metricLabel: 'OPS',
          metricValue: 'ITSM',
          span: 'normal',
        },
        {
          id: 'devops',
          icon: 'devops',
          code: 'MOD-06',
          title: 'DevOps & Automation',
          subtitle: 'CI/CD & IaC Mindset',
          description:
            'CI/CD pipelines, repeatable process automation, infrastructure-as-code mindset, and streamlined modern deployment workflows.',
          highlights: ['CI/CD Pipelines', 'Process Automation', 'IaC Mindset', 'Modern Deployments'],
          metricLabel: 'PIPELINE',
          metricValue: 'AUTO',
          span: 'normal',
        },
      ],
    },
    skills: {
      eyebrow: 'TECHNICAL INVENTORY',
      title: 'Technical Skills & Domains',
      subtitle: 'Filterable snapshot across infrastructure, IT operations, and software foundations.',
      filters: [
        { id: 'all', label: 'All Skills' },
        { id: 'infra', label: 'Infrastructure & Network' },
        { id: 'operations', label: 'NOC & IT Ops' },
        { id: 'dev', label: 'Software & Database' },
      ],
    },
    slaTool: {
      eyebrow: 'NOC UTILITY // SLA & UPTIME BUDGET',
      title: 'Interactive SLA & Downtime Budget Calculator',
      subtitle: 'Select a target availability tier to inspect exact allowable downtime budgets and the infrastructure architecture required.',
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
          architecture: 'Continuous Zabbix/Grafana telemetry, rapid alerting pipelines, and verified daily backups.',
        },
        {
          id: '99.95',
          sla: '99.95%',
          badge: 'PRODUCTION STD',
          daily: '43s',
          monthly: '21m 55s',
          yearly: '4h 22m 58s',
          architecture: 'HA virtualization clusters, redundant network paths, and documented NOC incident response runbooks.',
        },
        {
          id: '99.99',
          sla: '99.99%',
          badge: 'FOUR NINES',
          daily: '8.6s',
          monthly: '4m 23s',
          yearly: '52m 36s',
          architecture: 'Active-Active compute pools, redundant SAN/storage virtualization, automated failover, and periodic DR drills.',
        },
        {
          id: '99.999',
          sla: '99.999%',
          badge: 'FIVE NINES',
          daily: '0.86s',
          monthly: '26.3s',
          yearly: '5m 15s',
          architecture: 'Multi-DC geo-redundancy, 24/7 real-time observability, and zero-touch automated remediation.',
        },
      ],
    },
    experience: {
      eyebrow: 'OPERATIONAL TIMELINE',
      title: 'Professional Experience',
      subtitle:
        'A decade-long trajectory spanning IT support, network administration, enterprise virtualization, and NOC infrastructure engineering.',
      currentBadge: 'Active',
      items: [
        {
          id: 'skyroom',
          role: 'Virtualization & Monitoring (NOC) Specialist | Infrastructure Engineer',
          company: 'Mahbang Fanavari-haye Pars (Skyroom)',
          employmentType: 'Full-time',
          period: 'Oct 2023 – Present (3 Years Hands-On)',
          location: 'Full-time (Production NOC)',
          active: true,
          summary:
            'Three years of continuous hands-on production ownership across full-stack observability, VMware virtualization, vSAN storage, HPE server hardware, and diverse operational scenarios.',
          bullets: [
            'Operated end-to-end observability across diverse servers, network gear, and services using Zabbix, Prometheus, Grafana, and ELK Stack.',
            'Administered VMware virtualization clusters (vCenter, ESXi, vSAN) alongside HP / HPE ProLiant server hardware health, storage systems, and disaster recovery.',
            'Managed 24/7 NOC workflows, alert triage, root-cause incident handling, and executive infrastructure stability & SLA reporting.',
          ],
          tags: ['Zabbix', 'Prometheus', 'Grafana', 'ELK Stack', 'vCenter / ESXi', 'vSAN', 'HPE Servers', 'NOC'],
        },
        {
          id: 'nasr',
          role: 'IT & Network Officer | Zahedan Grade-Separated Intersections Project',
          company: 'Nasr Institute, Mashhad',
          employmentType: 'Full-time',
          period: 'Oct 2021 – Present',
          location: 'Mashhad, Iran',
          active: true,
          summary:
            'Managed IT and network operations for the Zahedan Grade-Separated Intersections project while digitizing and standardizing project documentation.',
          bullets: [
            'Managed IT infrastructure and network operations for the Zahedan Grade-Separated Intersections project.',
            'Digitized, organized, and standardized project documents and operational records for reliable retrieval.',
            'Maintained consistent technical support and network reliability across project teams.',
          ],
          tags: ['IT Operations', 'Networking', 'Documentation', 'Digitization'],
        },
        {
          id: 'bar-association',
          role: 'IT & Network Specialist',
          company: 'Neyshabur County Bar Association',
          employmentType: 'Part-time',
          period: 'Nov 2015 – Present',
          location: 'Neyshabur, Iran',
          active: true,
          summary:
            'Long-term stewardship of organizational IT infrastructure, network operations, IT service management, and technical support.',
          bullets: [
            'Managed core IT infrastructure and local network operations with ongoing uptime maintenance.',
            'Administered IT service management (ITSM) workflows and routine system upkeep.',
            'Provided direct technical support, troubleshooting, and infrastructure guidance.',
          ],
          tags: ['IT Infrastructure', 'Networking', 'ITSM', 'Technical Support'],
        },
      ],
    },
    education: {
      eyebrow: 'ACADEMIC FOUNDATION',
      title: 'Education & Academic Projects',
      subtitle:
        'A software engineering degree that strengthens scripting, database fluency, and automation across infrastructure operations.',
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
      skillsLabel: 'Core Technologies Used',
      skills: ['C#', 'MySQL', 'PHP', 'Laravel', 'CSS'],
    },
    contact: {
      eyebrow: 'QUICK CONNECT // DIRECT CHANNELS',
      title: 'Get in Touch',
      subtitle:
        'Available to discuss infrastructure architecture, virtualization, monitoring & NOC operations, or technical collaborations.',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      collaborationCardLabel: 'Collaboration & Availability',
      collaborationCardTitle: 'Remote, Advisory & Project-Based',
      collaborationCardDesc:
        'Available for remote engagements, infrastructure & virtualization consulting, NOC observability setups, and reliability-driven projects.',
      collaborationTags: ['Remote Ready', 'Infra & NOC Advisory', 'Project-Based'],
      copyAction: 'Copy',
      copiedFeedback: 'Copied',
      emailCopiedToast: 'Email address copied to clipboard.',
      phoneCopiedToast: 'Phone number copied to clipboard.',
      sendEmailAction: 'Send Email',
      callAction: 'Call Now',
      socialsHeading: 'Global Profiles & Direct Messaging',
      domesticMessengersHeading: 'Iranian Messengers (Via Mobile Number)',
      domesticMessengersNote: 'Copy the mobile number or open the web app to connect on Eitaa, Bale, or Rubika.',
      openWebAppAction: 'Web App',
      openProfileAction: 'Open Profile',
      placeholderBadge: 'Update in config',
      responseNote: 'Fast response via phone call & social networks',
    },
    footer: {
      tagline: 'Infrastructure, Virtualization & Network Operations Center (NOC)',
      rights: 'All rights reserved — Ali Kamalzadeh.',
      builtWith: 'Built with Astro & Tailwind (Static SSG)',
      backToTop: 'Back to top',
      systemStatus: 'ALL SYSTEMS OPERATIONAL',
    },
  },
};

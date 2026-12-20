# Ali Kamalzadeh — Bilingual Infrastructure & NOC Portfolio (`alikamalzadeh.ir`)

پورتفولیوی دوزبانه (فارسی RTL و انگلیسی LTR) با تم **Dark Infrastructure / NOC & Telemetry** ساخته‌شده با **Astro (SSG)** و **Tailwind CSS**؛ سبک، فوق‌سریع و بهینه‌شده برای میزبانی اشتراکی **DirectAdmin** (حتی با محدودیت ۱ گیگابایت فضا).

A clean, production-ready bilingual (Persian RTL & English LTR) personal portfolio built with **Astro (Static Site Generation)** and **Tailwind CSS**—designed with a dark NOC & telemetry dashboard aesthetic and optimized for lightweight **DirectAdmin** shared hosting.

---

## فهرست مطالب / Table of Contents
- [ویژگی‌ها / Features](#features)
- [ساختار پروژه / Project Structure](#project-structure)
- [اجرای محلی / Local Development](#local-development)
- [ویرایش اطلاعات و لینک‌ها / Updating Content & Social Links](#updating-content)
- [انتشار روی GitHub و استقرار خودکار در DirectAdmin / Automated Deployment](#deployment)

---

<a id="features"></a>
## ویژگی‌ها / Features

- **Astro Static SSG:** خروجی کاملاً استاتیک (HTML/CSS/JS) بدون نیاز به Node.js روی سرور هاست و با حجم بسیار کم (چند صد کیلوبایت).
- **دوزبانه بومی (FA / EN):** مسیریابی بومی Astro روی `/fa/` (راست‌به‌چپ با فونت **Vazirmatn**) و `/en/` (چپ‌به‌راست با فونت **Inter** و **JetBrains Mono**)، همراه با ریدایرکت هوشمند از `/` با حفظ ترجیح کاربر.
- **کنسول تله‌متری تعاملی NOC:** نمایشگر زنده نودهای زیرساخت (`NOC-MON-01`، `VSPHERE-CL-02`، `CORE-NET-03`)، نمودار اسپارک‌لاین و ساعت زنده تهران/نیشابور.
- **Bento Grid و مهارت‌های فیلترپذیر:** شش حوزه تخصصی کلیدی با افکت Spotlight و تگ‌های مهارت قابل فیلتر.
- **ارتباط سریع با کپی تک‌کلیک:** کپی سریع ایمیل و شماره تماس همراه با اعلان Toast و دکمه‌های ارسال ایمیل و تماس مستقیم.
- **سئو و بهینه‌سازی کامل:** تگ‌های Open Graph، `hreflang` دوزبانه، JSON-LD، نقشه سایت (`sitemap-index.xml`)، `robots.txt` و `.htaccess` بهینه‌شده برای DirectAdmin.

---

<a id="project-structure"></a>
## ساختار پروژه / Project Structure

```text
alikamalzadeh-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml             # استقرار خودکار FTPS روی DirectAdmin
├── public/
│   ├── .htaccess                  # ریدایرکت HTTPS، کش، Gzip و 404 برای DirectAdmin
│   ├── favicon.svg                # آیکون تله‌متری سایت
│   ├── og-image.jpg               # تصویر پیش‌نمایش شبکه‌های اجتماعی (Open Graph)
│   └── robots.txt                 # قوانین خزنده‌های موتور جستجو
├── src/
│   ├── components/
│   │   ├── BentoSkills.astro      # گرید بنتو ۶ حوزه تخصصی + فیلتر مهارت‌ها
│   │   ├── EducationSection.astro # تحصیلات و پروژه‌های دانشگاهی
│   │   ├── ExperienceTimeline.astro # تایم‌لاین سوابق شغلی
│   │   ├── Footer.astro           # فوتر مینیمال با وضعیت سیستم
│   │   ├── Hero.astro             # بخش معرفی + کنسول تله‌متری تعاملی NOC
│   │   ├── Navbar.astro           # نوبار + سوئیچر آنی FA/EN + منوی موبایل
│   │   ├── QuickConnect.astro     # ایمیل/تلفن با کپی تک‌کلیک + شبکه‌های اجتماعی
│   │   └── Toast.astro            # نوتیفیکیشن کپی موفق
│   ├── data/
│   │   └── profile.ts             # تمام متون فارسی و انگلیسی و لینک‌های اجتماعی
│   ├── layouts/
│   │   └── BaseLayout.astro       # مدیریت RTL/LTR، فونت‌ها و سئو
│   ├── pages/
│   │   ├── en/index.astro         # صفحه اصلی انگلیسی (/en/)
│   │   ├── fa/index.astro         # صفحه اصلی فارسی (/fa/)
│   │   ├── 404.astro              # صفحه خطای ۴۰۴ دوزبانه
│   │   └── index.astro            # ریدایرکت هوشمند ریشه (/)
│   └── styles/
│       └── global.css             # استایل پایه، Tailwind و انیمیشن‌ها
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

---

<a id="local-development"></a>
## اجرای محلی / Local Development

### پیش‌نیاز / Prerequisites
- **Node.js 20+** (پیشنهادی: Node.js 22 LTS)

### دستورات / Commands

```bash
# 1. ورود به پوشه پروژه / Enter project folder
cd alikamalzadeh-portfolio

# 2. نصب وابستگی‌ها / Install dependencies
npm install

# 3. اجرای سرور توسعه / Start local dev server (http://localhost:4321)
npm run dev

# 4. بررسی تایپ‌اسکریپت و ساخت نسخه نهایی / Type-check & production static build
npm run build

# 5. پیش‌نمایش خروجی ساخته‌شده / Preview built site locally
npm run preview
```

خروجی نهایی سایت پس از اجرای `npm run build` در پوشه `dist/` قرار می‌گیرد.

---

<a id="updating-content"></a>
## ویرایش اطلاعات و لینک‌های GitHub / Telegram / Updating Content

تمامی متون فارسی (`fa`)، انگلیسی (`en`)، مشخصات تماس و لینک‌های شبکه‌های اجتماعی در یک فایل متمرکز به نام `src/data/profile.ts` قرار دارند.

برای به‌روزرسانی لینک‌های **GitHub** و **Telegram**:
1. فایل `src/data/profile.ts` را باز کنید.
2. در بخش `siteConfig.socials`، مقادیر `handle` و `url` را ویرایش کرده و مقدار `isPlaceholder` را به `false` تغییر دهید:

```ts
{
  id: 'github',
  label: { fa: 'گیت‌هاب', en: 'GitHub' },
  handle: 'github.com/YOUR_USERNAME',
  url: 'https://github.com/YOUR_USERNAME',
  isPlaceholder: false,
},
{
  id: 'telegram',
  label: { fa: 'تلگرام', en: 'Telegram' },
  handle: '@YOUR_HANDLE',
  url: 'https://t.me/YOUR_HANDLE',
  isPlaceholder: false,
},
```

---

<a id="deployment"></a>
## راهنمای انتشار روی GitHub و استقرار خودکار روی DirectAdmin / Automated Deployment

### گام ۱: ساخت مخزن و Push روی GitHub (Step 1: Push to GitHub)

```bash
git init
git add .
git commit -m "feat: initial bilingual NOC portfolio"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin main
```

### گام ۲: ساخت اکانت FTP اختصاصی در DirectAdmin (Step 2: Create FTP Account in DirectAdmin)

1. وارد پنل **DirectAdmin** هاست خود شوید.
2. از بخش **Account Manager** وارد **FTP Management** شوید.
3. یک اکانت FTP جدید بسازید (مثلاً `deploy@alikamalzadeh.ir`) و مسیر آن را روی پوشه `public_html` دامنه `alikamalzadeh.ir` تنظیم کنید (معمولاً `/domains/alikamalzadeh.ir/public_html/` یا مستقیماً `/public_html/` بسته به ساختار هاست).
4. یک رمز عبور قوی انتخاب کرده و ذخیره کنید.

### گام ۳: تنظیم GitHub Secrets (Step 3: Configure GitHub Secrets)

در مخزن GitHub خود به مسیر زیر بروید:
**Settings → Secrets and variables → Actions → New repository secret**

چهار Secret زیر را دقیقاً با همین نام‌ها ایجاد کنید:

| Secret Name | مثال مقدار / Example Value | توضیح / Description |
| :--- | :--- | :--- |
| `FTP_SERVER` | `ftp.alikamalzadeh.ir` یا IP سرور | نشانی سرور FTP هاست دایرکت‌ادمین |
| `FTP_USERNAME` | `deploy@alikamalzadeh.ir` | نام کاربری FTP ساخته‌شده در DirectAdmin |
| `FTP_PASSWORD` | `YourStrongPassword!` | رمز عبور اکانت FTP |
| `FTP_SERVER_DIR` | `/public_html/` یا `/` | مسیر مقصد آپلود (حتماً با `/` شروع و تمام شود) |

> **نکته مهم درباره `FTP_SERVER_DIR`:**
> اگر اکانت FTP شما مستقیماً به داخل `public_html` محدود (chroot) شده باشد، مقدار `FTP_SERVER_DIR` را `/` قرار دهید. اگر از اکانت اصلی هاست استفاده می‌کنید، مقدار را `/domains/alikamalzadeh.ir/public_html/` یا `/public_html/` بگذارید.

### گام ۴: استقرار خودکار (Step 4: Automatic Deployment)

- از این پس با هر `git push` روی شاخه `main` (یا اجرای دستی از تب **Actions → Build and Deploy to DirectAdmin → Run workflow**)، پروژه به‌صورت خودکار Build شده و محتویات پوشه `dist/` از طریق **FTPS** روی `public_html` مستقر می‌شود.
- پوشه‌های سیستمی مانند `.well-known/` (برای تمدید خودکار SSL/Let's Encrypt) و `cgi-bin/` در فایل `deploy.yml` مستثنی شده‌اند تا هرگز حذف یا بازنویسی نشوند.

---

### روش جایگزین: آپلود دستی (Manual Upload Alternative)
اگر ترجیح می‌دهید بدون GitHub Actions منتشر کنید، دستور `npm run build` را اجرا کرده و محتویات پوشه `dist/` (از جمله فایل مخفی `.htaccess`) را مستقیماً داخل `public_html` در File Manager دایرکت‌ادمین آپلود نمایید.

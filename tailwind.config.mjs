/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        noc: {
          bg: '#060a10',
          surface: '#0b111c',
          elevated: '#111a2a',
          border: '#1e293b',
          emerald: '#10b981',
          cyan: '#06b6d4',
          amber: '#f59e0b',
        },
      },
      fontFamily: {
        fa: ['Vazirmatn', 'Inter', 'system-ui', 'sans-serif'],
        en: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'noc-card': '0 10px 30px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.04)',
        'noc-glow': '0 0 0 1px rgba(16, 185, 129, 0.25), 0 12px 32px -12px rgba(6, 182, 212, 0.22)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
        'scan-line': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-line': 'scan-line 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

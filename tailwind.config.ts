import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary palette
        ink: {
          black: '#0D0D0D',
          dark: '#1A1A1A',
        },
        stone: {
          600: '#6B6B6B',
          300: '#C8C8C8',
        },
        parchment: '#F5F0E8',
        // Art accent colors
        sage: '#8A9E8B',
        clay: '#B8886A',
        dusk: '#7A85A0',
        'gold-muted': '#C4A96B',
        // Semantic colors
        success: '#5A8A5A',
        warning: '#C4913A',
        error: '#A05050',
        info: '#5A78A0',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['34px', { lineHeight: '41px', fontWeight: '600' }],
        'title-1': ['28px', { lineHeight: '34px', fontWeight: '700' }],
        'title-2': ['22px', { lineHeight: '28px', fontWeight: '600' }],
        'title-3': ['20px', { lineHeight: '25px', fontWeight: '500' }],
        body: ['17px', { lineHeight: '22px', fontWeight: '400' }],
        'body-sm': ['15px', { lineHeight: '20px', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '18px', fontWeight: '400' }],
        micro: ['11px', { lineHeight: '13px', fontWeight: '400' }],
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        12: '48px',
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        subtle: '0px 1px 4px rgba(0,0,0,0.06)',
        card: '0px 4px 16px rgba(0,0,0,0.08)',
        modal: '0px 8px 32px rgba(0,0,0,0.12)',
      },
      maxWidth: {
        mobile: '390px',
      },
    },
  },
  plugins: [],
}

export default config

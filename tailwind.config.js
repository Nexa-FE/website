/** @type {import('tailwindcss').Config} */

const config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/views/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'mobile': { max: '800px' },
        'web': { min: '800.1px' },
        'web-mini-and-mobile': { max: '1160px' },
        'web-mini': { min: '800.1px', max: '1160px' },
        'showreel-card-min': { min: '1120px', max: '1240px'},
        'web-large': { min: '1160.1px' },
        'web-xl': { min: '1680.1px' },
        'web-2xl': { min: '1920px'},
        'web-3xl': { min: '2100.1px'},
      },
      colors: {
        'white/4': 'rgba(255, 255, 255, 0.04)',
        'white/6': 'rgba(255, 255, 255, 0.06)',
        'white/8':  'rgba(255, 255, 255, 0.08)',
        'white/16':  'rgba(255, 255, 255, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
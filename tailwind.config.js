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
        'web-large': { min: '1024.1px' },
        'web-mini': { min: '800px', max: '1024px' },
        'web-mini-and-mobile': { max: '1024px' },
        'showreel-card-min': { min: '1120px', max: '1240px'},
      },
      colors: {
        'white/4': 'rgba(255, 255, 255, 0.04)',
        'white/6': 'rgba(255, 255, 255, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
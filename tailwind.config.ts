// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Based on your design image
        'brand-primary': '#4A6FFF', // The main blue for buttons and accents
        'brand-primary-light': 'rgba(74, 111, 255, 0.1)', // For hover effects & light borders
        'text-heading': '#1D2C3C',    // For main headlines
        'text-body': '#5A6776',       // For paragraphs and secondary text
        'brand-background': '#F5F8FA', // The light blueish-gray page background
        'brand-dark': '#232323',      // For the app store buttons
      },
      fontFamily: {
        // You can add a custom font like Inter or Manrope here if you want
        // sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'lg': '10px', // A slightly larger border radius to match the design
      }
    },
  },
  plugins: [],
};
export default config;
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        'bg-primary': '#0a0a0f',
        'bg-secondary': '#14141f',
        'bg-card': '#1a1a2e',
        'bg-card-hover': '#252540',
        'text-primary': '#ffffff',
        'text-secondary': '#a0a0b8',
        'accent': '#6366f1',
        'border': '#2a2a3e',
      },
    },
  },
  plugins: [],
}


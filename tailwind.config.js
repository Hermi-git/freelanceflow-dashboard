/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1',
          light: '#818CF8',
          dark: '#4F46E5',
        },
        accent: {
          DEFAULT: '#059669',
          light: '#10B981',
          dark: '#047857',
        },
        background: '#F5F3FF',
        foreground: '#1E1B4B',
        card: '#FFFFFF',
        border: '#E0E7FF',
        muted: '#EBEFF9',
        'muted-foreground': '#475569',
        destructive: '#DC2626',
      },
      fontFamily: {
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'sidebar': '256px',
        'topbar': '64px',
      },
    },
  },
  plugins: [],
}


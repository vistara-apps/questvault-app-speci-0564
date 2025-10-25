/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        textMuted: 'hsl(240, 5%, 65%)',
        primary: 'hsl(262, 83%, 58%)',
        primaryDark: 'hsl(262, 83%, 48%)',
        accent: 'hsl(142, 76%, 36%)',
        accentLight: 'hsl(142, 76%, 86%)',
        success: 'hsl(142, 76%, 36%)',
        error: 'hsl(0, 72%, 51%)',
        warning: 'hsl(38, 92%, 50%)',
        border: 'hsl(240, 4%, 16%)',
        surface: 'hsl(240, 6%, 10%)',
        surfaceHover: 'hsl(240, 6%, 14%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(262, 83%, 58%, 0.12), 0 2px 8px hsla(0, 0%, 0%, 0.24)',
        'glow': '0 0 32px hsla(262, 83%, 58%, 0.4)',
        'subtle': '0 2px 8px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.3)' },
          '100%': { boxShadow: '0 0 40px hsla(262, 83%, 58%, 0.6)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'blush-pink': '#FFB6C1',
        'rose-gold': '#B76E79',
        'soft-lavender': '#E6D5E8',
        'cream': '#FFF8F3',
        'pale-rose': '#F5E6E8',
        'light-mauve': '#DCC9D6',
      },
      backgroundImage: {
        'gradient-dreamy': 'linear-gradient(135deg, #FFB6C1 0%, #E6D5E8 50%, #FFF8F3 100%)',
        'gradient-soft': 'linear-gradient(180deg, rgba(255,182,193,0.1) 0%, rgba(230,213,232,0.1) 100%)',
        'gradient-glow': 'radial-gradient(circle, rgba(255,182,193,0.2) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'typewriter': 'typewriter 4s steps(40, end)',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5', boxShadow: '0 0 20px rgba(255,182,193,0.3)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(255,182,193,0.6)' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        fadeInUp: {
          from: {
            opacity: '0',
            transform: 'translate3d(0, 40px, 0)',
          },
          to: {
            opacity: '1',
            transform: 'translate3d(0, 0, 0)',
          },
        },
        fadeInDown: {
          from: {
            opacity: '0',
            transform: 'translate3d(0, -40px, 0)',
          },
          to: {
            opacity: '1',
            transform: 'translate3d(0, 0, 0)',
          },
        },
        scaleIn: {
          from: {
            opacity: '0',
            transform: 'scale(0.9)',
          },
          to: {
            opacity: '1',
            transform: 'scale(1)',
          },
        },
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(10px)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(255,182,193,0.4)',
        'glow-lg': '0 0 40px rgba(255,182,193,0.6)',
      },
    },
  },
  plugins: [],
}

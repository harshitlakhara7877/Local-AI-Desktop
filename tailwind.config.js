/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090b',
        foreground: '#fafafa',
        surface: '#18181b',
        'surface-elevated': '#1f1f23',
        border: '#27272a',
        accent: {
          DEFAULT: '#6366f1',
          muted: 'rgba(99, 102, 241, 0.15)',
          hover: '#818cf8',
        },
        error: '#ef4444',
        success: '#22c55e',
        warning: '#f59e0b',
        muted: '#71717a',
        'muted-foreground': '#a1a1aa',
      },
      borderRadius: {
        lg: '12px',
        md: '10px',
        sm: '8px',
      },
    },
  },
  plugins: [],
}

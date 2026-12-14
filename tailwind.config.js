/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        cream: '#FFFDF6',       // Background utama
        accent: '#FFD943',      // Primary accent kuning
        accentHover: '#F5CB24',
        ink: '#171717',         // Text dan outline kontras tinggi
        cardBg: '#FFFFFF',
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px #171717',
        'brutal-lg': '8px 8px 0px 0px #171717',
        'brutal-sm': '2px 2px 0px 0px #171717',
      }
    },
  },
  plugins: [],
}
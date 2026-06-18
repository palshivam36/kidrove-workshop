/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Token system — see README "Design notes" for rationale
        navy: '#12142B', // Ink Navy — background, headings
        cloud: '#FAF9F6', // Cloud White — light section background
        teal: '#00C9A7', // Circuit Teal — primary accent (AI/robotics)
        coral: '#FF6F59', // Spark Coral — CTA / energy accent
        slate: '#5B6178', // body copy on light backgrounds
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(18, 20, 43, 0.06), 0 8px 24px -8px rgba(18, 20, 43, 0.12)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'primary': '#13ec13',
                'primary-hover': '#0fd60f',
                'background-light': '#f6f8f6',
                'background-dark': '#102210',
                'surface-light': '#ffffff',
                'surface-dark': '#1a2e1a',
                'text-main': '#0d1b0d',
                'text-muted': '#4c9a4c',
                'border-light': '#e7f3e7',
            },
            fontFamily: {
                'display': ['Plus Jakarta Sans', 'sans-serif'],
                'serif': ['Playfair Display', 'serif'],
            },
            borderRadius: {
                'DEFAULT': '0.25rem',
                'lg': '0.5rem',
                'xl': '0.75rem',
            },
        },
    },
    plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0f172a",
                card: "#1e293b",
                "card-hover": "#334155",
            }
        },
    },
    plugins: [],
}

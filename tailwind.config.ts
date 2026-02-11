import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                panel: "var(--panel-bg)",
                card: "var(--card-bg)",
                text: "var(--text)",
                muted: "var(--text-muted)",
                accent: "var(--accent)",
                accent2: "var(--accent-2)",
                border: "var(--border)",
            },
            borderRadius: {
                sm: "var(--r-sm)",
                md: "var(--r-md)",
                lg: "var(--r-lg)",
                xl: "var(--r-xl)",
            },
            boxShadow: {
                card: "var(--shadow-card)",
            },
            transitionTimingFunction: {
                DEFAULT: "var(--ease)",
                premium: "var(--ease)",
            },
            borderColor: {
                DEFAULT: "var(--border)",
            },
        },
    },
    plugins: [],
};
export default config;

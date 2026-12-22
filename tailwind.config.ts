import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { pine:"#0F172A", guild:"#059669", gold:"#F59E0B", parchment:"#FAF9F6", slate:"#475569" }, fontFamily: { sans:["Inter","Arial","sans-serif"], display:["Manrope","Arial","sans-serif"] } } }, plugins: [] } satisfies Config;

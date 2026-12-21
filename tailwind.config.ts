import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { pine:"#142D32", guild:"#287D72", gold:"#D4A373", parchment:"#F7F4ED", slate:"#263D40" }, fontFamily: { sans:["Inter","Arial","sans-serif"], display:["Manrope","Arial","sans-serif"] } } }, plugins: [] } satisfies Config;

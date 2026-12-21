import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Side Quest Lagi | Find your next quest",description:"Demo marketplace for short-term work in Brunei and South Asia."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "leaflet/dist/leaflet.css";
import "./globals.css";
import { Footer } from "@/components/nav";
export const metadata:Metadata={title:"Side Quest Lagi | Your next quest awaits",description:"A fictional regional paid gig marketplace for Questers and Bosses."};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}<Footer/></body></html>}

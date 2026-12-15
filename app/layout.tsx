import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SHAH LAB | Science, Considered", description: "SHAH LAB — bilingual global catalogue and product information." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

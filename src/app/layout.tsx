import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Родословная семьи Николаевых", description: "Семейный архив и интерактивное генеалогическое дерево" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body>{children}</body></html>; }

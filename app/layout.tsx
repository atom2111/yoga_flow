import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // <-- Оставь только это
// Импорт курсора
import { Pointer } from "@/components/ui/pointer"; // Проверь путь (ui или magicui)

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Yoga Flow Studio",
  description: "Space for your mind and body",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {/* Добавляем курсор */}
        <Pointer className="fill-stone-800/80 hidden md:block" />
        {children}
      </body>
    </html>
  );
}
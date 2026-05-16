import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WebApp Flashcard",
  description: "Mobile-first flashcard app powered by Google Sheets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

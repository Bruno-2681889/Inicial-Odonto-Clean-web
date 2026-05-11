import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OdontoCloud",
  description: "Sistema web para clínicas odontológicas"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

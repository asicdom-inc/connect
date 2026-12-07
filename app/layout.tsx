import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Institucional | ASICDOM",
  description:
    "Conoce la identidad, planificación estratégica y documentación institucional oficial de ASICDOM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

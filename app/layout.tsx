import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rafaella Santana | Psicóloga em Recife",
  description:
    "Psicoterapia para adultos em Recife, com atendimento online e presencial. Agende sua primeira conversa pelo WhatsApp.",
  openGraph: {
    title: "Rafaella Santana | Psicóloga em Recife",
    description:
      "Atendimento psicológico acolhedor em Recife, online e presencial.",
    images: ["/rafaella-reference.jpeg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

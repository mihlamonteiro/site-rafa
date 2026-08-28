import type { Metadata } from "next";
import { Geist_Mono, Montserrat } from "next/font/google";
import ScrollReveal from "./ScrollReveal";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://psirafaellasantana.com.br"),
  title:
    "Rafaella Santana | Psicóloga em Recife para adolescentes, adultos e idosos",
  description:
    "Psicóloga clínica em Recife, com atendimento presencial e online para adolescentes, adultos e idosos. Terapia Cognitivo-Comportamental na Clínica Luciano Viana.",
  keywords: [
    "psicóloga em Recife",
    "psicóloga Recife",
    "psicóloga para adolescentes Recife",
    "psicóloga para adultos Recife",
    "psicóloga clínica Recife",
    "terapia cognitivo comportamental Recife",
    "TCC Recife",
    "atendimento psicológico Recife",
    "psicoterapia Recife",
    "Clínica Luciano Viana",
    "RioMar Trade Center",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Rafaella Santana | Psicóloga em Recife para adolescentes, adultos e idosos",
    description:
      "Atendimento psicológico acolhedor em Recife, online e presencial, com orientação pela Terapia Cognitivo-Comportamental.",
    type: "website",
    locale: "pt_BR",
    url: "/",
    images: ["/rafaella-reference.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafaella Santana | Psicóloga em Recife",
    description:
      "Psicóloga clínica em Recife com atendimento presencial e online para adolescentes, adultos e idosos.",
    images: ["/rafaella-reference.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/LOGO S FUNDO6.png",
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
        className={`${montserrat.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}

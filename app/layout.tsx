import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { companyInfo, siteUrl } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  title: "Bisnis Supply | Supplier Kebutuhan Usaha Cepat, Fleksibel, dan Profesional",
  description:
    "Bisnis Supply membantu kebutuhan usaha untuk laundry, UMKM, kantor, cafe kecil, dan cleaning service dengan fast response, supply rutin, order fleksibel, dan konsultasi gratis via WhatsApp.",
  applicationName: companyInfo.name,
  keywords: [
    "supplier kebutuhan usaha",
    "supplier laundry",
    "supplier UMKM",
    "supplier kantor",
    "supplier operasional usaha",
  ],
  openGraph: {
    title: `${companyInfo.name} | Supplier Kebutuhan Usaha`,
    description:
      "Bisnis Supply membantu bisnis mendapatkan kebutuhan operasional dengan cepat, fleksibel, dan siap support supply rutin.",
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: companyInfo.name,
  },
  twitter: {
    card: "summary_large_image",
    title: companyInfo.name,
    description:
      "Bisnis Supply siap membantu operasional bisnis Anda dengan respon cepat dan proses order yang lebih praktis.",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} pb-24 md:pb-0`}>{children}</body>
    </html>
  );
}

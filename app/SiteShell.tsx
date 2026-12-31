import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import type { Lang } from "./content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://yusufislamaras.vercel.app";

const personJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yusuf İslam Aras",
  jobTitle: lang === "en" ? "Full-Stack Software Developer" : "Full-Stack Yazılım Geliştirici",
  url: siteUrl,
  email: "mailto:yusufislamaras08@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Bursa", addressCountry: "TR" },
  alumniOf: "Bursa Uludağ Üniversitesi",
  sameAs: [
    "https://github.com/YusufIslamAras",
    "https://www.linkedin.com/in/yusuf-islam-aras/",
  ],
});

const descriptions = {
  tr: "Modern web çözümleri ve mobil uygulama geliştirme portfolyosu.",
  en: "Portfolio of modern web solutions and mobile app development.",
};

export function buildMetadata(lang: Lang): Metadata {
  const title = "Yusuf İslam Aras | Full-Stack Developer";
  const description = descriptions[lang];
  return {
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: lang === "en" ? "/en" : "/",
      languages: { tr: "/", en: "/en", "x-default": "/" },
    },
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: lang === "en" ? "en_US" : "tr_TR",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default function SiteShell({
  lang,
  children,
}: Readonly<{
  lang: Lang;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
        />
        {children}
      </body>
    </html>
  );
}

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

const siteUrl = "https://yusufislamaras.vercel.app";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yusuf İslam Aras",
  jobTitle: "Full-Stack Yazılım Geliştirici",
  url: siteUrl,
  email: "mailto:yusufislamaras08@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Bursa", addressCountry: "TR" },
  alumniOf: "Bursa Uludağ Üniversitesi",
  sameAs: [
    "https://github.com/YusufIslamAras",
    "https://www.linkedin.com/in/yusuf-islam-aras/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Yusuf İslam Aras | Full-Stack Developer",
  description: "Modern web çözümleri ve mobil uygulama geliştirme portfolyosu.",
  openGraph: {
    title: "Yusuf İslam Aras | Full-Stack Developer",
    description: "Modern web çözümleri ve mobil uygulama geliştirme portfolyosu.",
    type: "website",
    locale: "tr_TR",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

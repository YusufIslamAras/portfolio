import type { ReactNode } from "react";

export type Lang = "tr" | "en";

const W = ({ children }: { children: ReactNode }) => <strong className="text-white font-medium">{children}</strong>;
const C = ({ children }: { children: ReactNode }) => <strong className="text-cyan-400 font-medium">{children}</strong>;

const tr = {
  switchLang: { href: "/en", label: "EN", aria: "Switch to English" },
  nav: { about: "Hakkımda", career: "Kariyer", projects: "Projeler", contact: "İletişim" },
  hero: {
    text: <>Sadece kod yazmıyorum; yüksek trafikli e-ticaret altyapılarından, kompleks SaaS platformlarına kadar <strong className="text-cyan-400 font-semibold">ölçeklenebilir mimariler</strong> inşa ediyorum.</>,
    cta: "Mimariyi İncele",
    cv: "CV İndir",
    cvFile: "yusuf-islam-aras-cv.pdf",
  },
  stats: [
    { value: "114", label: "Günlük CRM Kullanıcısı" },
    { value: "B2B/B2C", label: "E-Ticaret Deneyimi" },
    { value: "Web + Mobil", label: "Next.js & React Native" },
    { value: "Uçtan Uca", label: "Sunucu & Veritabanı" },
  ],
  about: {
    title: "Hakkımda",
    paragraphs: [
      <>Merhaba, ben Yusuf. <W>Bursa</W> merkezli çalışan, dijital problemlere mühendislik vizyonuyla yaklaşan bir Full-Stack Geliştiriciyim. <W>Uludağ Üniversitesi Bilgisayar Programcılığı</W> eğitimimin üzerine, sektörde sağlam ve sürdürülebilir kod mimarileri üretiyorum.</>,
      <><W>Tek İşim Gayrimenkul</W> için sıfırdan geliştirdiğim CRM platformu bugün Türkiye genelinde <C>114 emlak danışmanı</C> tarafından her gün kullanılıyor; uçtan uca ürün geliştirme ve IT altyapısı yönetimi konusundaki en somut referansım.</>,
      <>Kapsamlı <C>E-Ticaret sistemlerinden</C>, özel <C>SaaS çözümlerine</C> kadar geniş bir yelpazede görev aldım. Projelerde sadece arayüzü kodlamakla kalmıyor; <W>C#, ASP.NET Core, SQL</W> üçgeninde veritabanı optimizasyonunu kurguluyor, <W>React ve Next.js</W> ile kullanıcıya kusursuz bir deneyim sunuyorum. Sunucu yönetiminden canlıya almaya kadar sürecin her anında kontrol bende.</>,
    ],
    location: "Bursa, Türkiye | Remote & Hibrit",
  },
  career: {
    title: "Kariyer & Eğitim Rotası",
    tekisim: {
      date: "2026 - Halen",
      role: "Bilişim Uzmanı (IT & Yazılım Geliştirme)",
      items: [
        "Türkiye genelinde 114 danışmanın her gün kullandığı gayrimenkul CRM'ini tek geliştirici olarak sıfırdan geliştirdim: portföy, müşteri, fırsat (lead), takvim ve raporlama modülleri.",
        "Müşteri taleplerini portföylerle otomatik eşleştiren modül ve Leaflet ile harita tabanlı Keşfet ekranı.",
        "Supabase Auth, rol tabanlı yetkilendirme ve PostgreSQL Row Level Security ile veritabanı seviyesinde veri güvenliği.",
        "Sahadaki danışmanlar için mobil öncelikli PWA, şirket web siteleri, sunucu/panel yönetimi ve React Native & Expo ile mobil uygulamalar.",
      ],
    },
    aif: {
      role: "Full-Stack Yazılım Geliştirici",
      items: [
        "B2B odaklı kurumsal projelerde C# / ASP.NET mimarisi ile güvenli sunucu tarafı kodlaması.",
        "React.js ile state yönetimi yapılarak asenkron çalışan dinamik müşteri arayüzlerinin oluşturulması.",
        "E-Ticaret ödeme sistemleri ve harici RESTful API entegrasyonlarının başarılı şekilde gerçekleştirilmesi.",
      ],
    },
    education: {
      school: "Uludağ Üniversitesi",
      degree: "Bilgisayar Programcılığı",
      text: "Nesne Yönelimli Programlama (OOP), Algoritma Analizi ve Veritabanı Yönetimi üzerine kapsamlı eğitim. Teorik bilginin kurumsal düzeydeki projelere (SQL, C#, Web Mimarileri) pratik olarak entegre edilmesi süreci.",
    },
  },
  techTitle: "Teknoloji Cephaneliği",
  projects: {
    title: "Kritik Projeler",
    intro: "Basit web sitelerinden ziyade; veri güvenliği, yüksek trafik yönetimi ve algoritmik iş akışları gerektiren uygulamalar.",
    details: "Detayları Gör",
    detailsAria: (title: string) => `${title} detaylarını gör`,
    features: "Öne Çıkan Özellikler",
    visit: "Canlı Siteyi Ziyaret Et",
    close: "Kapat",
  },
  contact: {
    title: "Birlikte Çalışalım.",
    text: "Full-stack geliştirici pozisyonları, ekip çalışmaları veya yeni projeler için bana e-posta ya da LinkedIn üzerinden ulaşabilirsin.",
    emailAria: "E-posta gönder",
    credit: <>Kodlandı & <span className="text-cyan-500">Next.js</span> ile ayağa kaldırıldı.</>,
  },
};

const en: typeof tr = {
  switchLang: { href: "/", label: "TR", aria: "Türkçe sürüme geç" },
  nav: { about: "About", career: "Career", projects: "Projects", contact: "Contact" },
  hero: {
    text: <>I don&apos;t just write code; I build <strong className="text-cyan-400 font-semibold">scalable architectures</strong>, from high-traffic e-commerce systems to complex SaaS platforms.</>,
    cta: "Explore My Work",
    cv: "Download CV",
    cvFile: "yusuf-islam-aras-cv-en.pdf",
  },
  stats: [
    { value: "114", label: "Daily CRM Users" },
    { value: "B2B/B2C", label: "E-Commerce Experience" },
    { value: "Web + Mobile", label: "Next.js & React Native" },
    { value: "End to End", label: "Server & Database" },
  ],
  about: {
    title: "About Me",
    paragraphs: [
      <>Hi, I&apos;m Yusuf, a Full-Stack Developer based in <W>Bursa, Türkiye</W> who approaches digital problems with an engineering mindset. Building on my <W>Computer Programming degree from Uludağ University</W>, I create solid, maintainable software architectures.</>,
      <>The CRM platform I built from scratch for <W>Tek İşim Gayrimenkul</W>, a real estate company, is used every day by <C>114 real estate agents</C> across Türkiye. It is the clearest example of my work in end-to-end product development and IT infrastructure management.</>,
      <>I have worked on a wide range of projects, from comprehensive <C>e-commerce systems</C> to custom <C>SaaS solutions</C>. I go beyond the interface: I design and optimize databases with <W>C#, ASP.NET Core and SQL</W>, and deliver a smooth user experience with <W>React and Next.js</W>. I handle every step, from server management to going live.</>,
    ],
    location: "Bursa, Türkiye | Remote & Hybrid",
  },
  career: {
    title: "Career & Education",
    tekisim: {
      date: "2026 - Present",
      role: "IT Specialist (IT & Software Development)",
      items: [
        "Built, as the sole developer, a real estate CRM used every day by 114 agents across Türkiye: listings, clients, leads, calendar and reporting modules.",
        "A module that automatically matches client requests with listings, and a map-based Explore screen with Leaflet.",
        "Database-level data security with Supabase Auth, role-based access control and PostgreSQL Row Level Security.",
        "A mobile-first PWA for agents in the field, company websites, server/panel management and mobile apps with React Native & Expo.",
      ],
    },
    aif: {
      role: "Full-Stack Software Developer",
      items: [
        "Secure server-side development with C# / ASP.NET for B2B corporate projects.",
        "Dynamic, asynchronous client interfaces with state management in React.js.",
        "Integration of e-commerce payment systems and third-party RESTful APIs.",
      ],
    },
    education: {
      school: "Uludağ University",
      degree: "Computer Programming (Associate Degree)",
      text: "Comprehensive training in Object-Oriented Programming (OOP), algorithm analysis and database management, with theory applied to enterprise-level projects (SQL, C#, web architectures).",
    },
  },
  techTitle: "Tech Stack",
  projects: {
    title: "Key Projects",
    intro: "More than simple websites: applications that demand data security, high-traffic management and algorithmic workflows.",
    details: "View Details",
    detailsAria: (title: string) => `View details of ${title}`,
    features: "Key Features",
    visit: "Visit Live Site",
    close: "Close",
  },
  contact: {
    title: "Let's Work Together.",
    text: "For full-stack developer positions, collaborations or new projects, you can reach me by email or on LinkedIn.",
    emailAria: "Send email",
    credit: <>Coded & launched with <span className="text-cyan-500">Next.js</span>.</>,
  },
};

export const content = { tr, en };

// Projelerin İngilizce metinleri (id -> metin); Türkçeleri HomePage içindeki projectsData'da.
export const projectsEn: Record<number, { title: string; desc: string; features: string[] }> = {
  7: {
    title: "Nededine (nededine.com)",
    desc: "A news and entertainment platform with a live feed covering current affairs, politics, business, sports, technology, gaming and celebrity news. I built the daily highlights carousel, the content ranked by community reactions and the real-time voting module (Pick Your Side) from start to finish.",
    features: [
      "Daily highlights carousel and breaking news feed",
      "Category-based filtering (News, Technology, Gaming, Celebrity...)",
      "Content cards ranked by community reactions",
      "Real-time 'Pick Your Side' voting module",
    ],
  },
  1: {
    title: "Söz Gemisi (sozgemisi.com)",
    desc: "A large-scale literature and community platform made up of the Divan, Kamara and Dürbün modules. I built it end to end, including an advanced points and rank system that runs from 'Miço' (deckhand) to 'Sadrazam' (grand vizier) and anonymous posting with the 'Pirate Mask' algorithm.",
    features: [
      "Multi-layered discussions across the Divan, Kamara and Dürbün modules",
      "Gamification with points and ranks, from 'Miço' to 'Sadrazam'",
      "Anonymity through the 'Pirate Mask' algorithm",
      "Real-time data flow powered by Supabase",
    ],
  },
  3: {
    title: "Football Pitch Booking System",
    desc: "A cloud-based SaaS solution where users book pitches online in real time and venue managers handle hours, payments and customer records.",
    features: [
      "Real-time pitch and time slot availability calendar",
      "Manager dashboard for payments and customer records",
      "Cloud-based, multi-branch SaaS architecture",
      "Scalable data layer with Prisma + Supabase",
    ],
  },
  8: {
    title: "Gelirler ve Giderler (Income & Expenses)",
    desc: "A personal finance app with card-based balance tracking, monthly income and expense summaries, and debt and recurring transaction management. It also offers spending analysis from an AI-powered 'Smart Assistant' and premium receipt scanning with OCR.",
    features: [
      "Card-based balances and monthly income/expense summary",
      "AI-powered 'Smart Assistant' spending analysis",
      "Premium receipt scanning (OCR)",
      "Debt and recurring transaction (automatic payment) tracking",
    ],
  },
  2: {
    title: "Advanced E-Commerce Systems",
    desc: "High-traffic e-commerce platforms for B2B and B2C business models, with a dynamic cart algorithm, secure payment gateway integration, SEO-friendly architecture and a comprehensive admin panel for detailed stock and order tracking.",
    features: [
      "Dynamic cart and stock/order management",
      "Secure payment gateway integration",
      "SEO-friendly architecture built for high traffic",
      "Comprehensive admin panel",
    ],
  },
  5: {
    title: "Yıldız Tekstil Corporate Portal",
    desc: "Corporate identity, web interface development and UI/UX optimization for a large-scale textile manufacturer.",
    features: [
      "Corporate identity and brand language",
      "Web interface optimized for UI/UX",
      "SEO-focused content structure",
      "Graphic design and web development combined",
    ],
  },
  6: {
    title: "Interactive Concept Designs",
    desc: "Highly animated, fluid UI/UX concepts and niche web experiences made for special occasions and people (e.g. a birthday newspaper).",
    features: [
      "Personalized, highly animated experiences",
      "Fluid transitions with Framer Motion",
      "Niche single-page web experiences",
      "Fast publishing on GitHub Pages",
    ],
  },
};

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub, FaLinkedin, FaEnvelope,
  FaDownload, FaGraduationCap, FaBriefcase,
  FaMapMarkerAlt, FaBuilding, FaHome,
  FaExternalLinkAlt, FaTimes, FaCheckCircle, FaSearch
} from "react-icons/fa";
import {
  SiDotnet, SiReact, SiNextdotjs, SiTypescript,
  SiExpo, SiSupabase, SiPostgresql, SiTailwindcss
} from "react-icons/si";
import ParticlesBackground from "./ParticlesBackground";

// --- TEKNOLOJİ VERİLERİ ---
const techStack = [
  { name: ".NET / C#", icon: SiDotnet },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React Native / Expo", icon: SiExpo },
  { name: "Supabase", icon: SiSupabase },
  { name: "PostgreSQL / SQL", icon: SiPostgresql },
  { name: "Tailwind CSS", icon: SiTailwindcss }
];

// --- PROJE VERİLERİ ---
const projectsData = [
  {
    id: 7,
    title: "Nededine (nededine.com)",
    desc: "Gündem, siyaset, ekonomi, spor, teknoloji, oyun ve magazin kategorilerinde canlı haber akışı sunan haber & eğlence platformu. Günlük öne çıkanlar karuseli, topluluk reaksiyonlarıyla öne çıkan içerikler ve gerçek zamanlı oylama (Tarafını Seç) modülünü baştan sona geliştirdim.",
    tech: ["Next.js", "React", "Supabase", "Tailwind CSS"],
    img: "/nededine.webp",
    link: "https://nededine.com",
    features: [
      "Günlük öne çıkanlar karuseli ve son dakika akışı",
      "Kategori bazlı içerik filtreleme (Gündem, Teknoloji, Oyun, Magazin...)",
      "Topluluk reaksiyonlarıyla öne çıkan içerik kartları",
      "Gerçek zamanlı 'Tarafını Seç' oylama modülü"
    ],
    overlayColor: "bg-fuchsia-500/10",
    hoverBorder: "hover:border-fuchsia-500",
    shadow: "hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]",
    titleHover: "group-hover:text-fuchsia-400",
    accentText: "text-fuchsia-400",
    accentBg: "bg-fuchsia-500",
    accentBorder: "border-fuchsia-500/40"
  },
  {
    id: 1,
    title: "Söz Gemisi (sozgemisi.com)",
    desc: "Büyük ölçekli edebiyat ve etkileşim platformu. Divan, Kamara ve Dürbün modüllerinden oluşuyor. 'Miço'dan 'Sadrazam'a uzanan gelişmiş puan/rütbe sistemi ve 'Korsan Maskesi' algoritması ile anonimleşme özellikleri uçtan uca kodlandı.",
    tech: ["Next.js", "Supabase", "Prisma", "Expo", "Tailwind CSS"],
    img: "/sozgemisi.webp",
    link: "https://sozgemisi.com",
    features: [
      "Divan, Kamara ve Dürbün modülleriyle çok katmanlı tartışma deneyimi",
      "'Miço'dan 'Sadrazam'a puan/rütbe tabanlı gamification sistemi",
      "'Korsan Maskesi' algoritmasıyla anonimleşme",
      "Supabase tabanlı gerçek zamanlı veri akışı"
    ],
    overlayColor: "bg-amber-500/10",
    hoverBorder: "hover:border-amber-500",
    shadow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
    titleHover: "group-hover:text-amber-400",
    accentText: "text-amber-400",
    accentBg: "bg-amber-500",
    accentBorder: "border-amber-500/40"
  },
  {
    id: 3,
    title: "Halı Saha Rezervasyon Sistemi",
    desc: "Kullanıcıların gerçek zamanlı online randevu oluşturabildiği, saha yöneticilerinin ise saatleri, ödemeleri ve müşteri kayıtlarını yönetebildiği bulut tabanlı dinamik SaaS çözümü.",
    tech: ["Next.js", "Supabase", "Prisma"],
    img: "/halisaha.webp",
    link: "https://halisahaburda.com",
    features: [
      "Gerçek zamanlı saha/saat müsaitlik takvimi",
      "İşletmeci paneli: ödeme ve müşteri kaydı takibi",
      "Bulut tabanlı, çok şubeli SaaS mimarisi",
      "Prisma + Supabase ile ölçeklenebilir veri katmanı"
    ],
    overlayColor: "bg-green-500/10",
    hoverBorder: "hover:border-green-500",
    shadow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]",
    titleHover: "group-hover:text-green-400",
    accentText: "text-green-400",
    accentBg: "bg-green-500",
    accentBorder: "border-green-500/40"
  },
  {
    id: 8,
    title: "Gelirler ve Giderler",
    desc: "Kart bazlı bakiye takibi, aylık gelir/gider özeti, borç ve düzenli işlem yönetimi sunan kişisel finans uygulaması. Yapay zekâ destekli 'Akıllı Asistan' harcama analizi ve premium fiş/makbuz OCR okuma özelliğiyle zenginleştirildi.",
    tech: ["Expo (React Native)", "Next.js", "TypeScript"],
    img: "/gelirlervegiderler.webp",
    portrait: true,
    link: undefined,
    features: [
      "Kart bazlı bakiye ve aylık gelir/gider özeti",
      "Yapay zekâ destekli 'Akıllı Asistan' harcama analizi",
      "Premium fiş/makbuz OCR okuma",
      "Borç ve düzenli işlem (otomatik ödeme) takibi"
    ],
    overlayColor: "bg-indigo-500/10",
    hoverBorder: "hover:border-indigo-500",
    shadow: "hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]",
    titleHover: "group-hover:text-indigo-400",
    accentText: "text-indigo-400",
    accentBg: "bg-indigo-500",
    accentBorder: "border-indigo-500/40"
  },
  {
    id: 2,
    title: "Gelişmiş E-Ticaret Altyapıları",
    desc: "B2B/B2C iş modellerine uygun, yüksek trafik kaldırabilen e-ticaret platformları. Dinamik sepet algoritması, güvenli ödeme (Payment Gateway) entegrasyonu, SEO uyumlu mimari ve detaylı stok/sipariş takibi sunan kapsamlı admin paneli.",
    tech: ["ASP.NET Core", "React", "SQL Server", "REST API"],
    img: "/eticaret.webp",
    link: undefined,
    features: [
      "Dinamik sepet ve stok/sipariş yönetimi",
      "Güvenli ödeme (Payment Gateway) entegrasyonu",
      "SEO uyumlu, yüksek trafik kaldırabilen mimari",
      "Kapsamlı admin paneli"
    ],
    overlayColor: "bg-orange-500/10",
    hoverBorder: "hover:border-orange-500",
    shadow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
    titleHover: "group-hover:text-orange-400",
    accentText: "text-orange-400",
    accentBg: "bg-orange-500",
    accentBorder: "border-orange-500/40"
  },
  {
    id: 4,
    title: "Şahin Lojistik Bilişim Ağı",
    desc: "Kurumsal bir lojistik operasyonunun dijital kanadı. Filo yönetimi ve veri akışını optimize eden, modern arayüze sahip, güvenlik odaklı kurumsal web çözümü.",
    tech: ["ASP.NET Web API", "C#", "Bootstrap"],
    img: "/sahin-ss.webp",
    link: undefined,
    features: [
      "Filo yönetimi ve operasyon veri akışı optimizasyonu",
      "Güvenlik odaklı kurumsal backend mimarisi",
      "ASP.NET Web API ile RESTful entegrasyonlar",
      "Modern, kurumsal arayüz tasarımı"
    ],
    overlayColor: "bg-blue-500/10",
    hoverBorder: "hover:border-blue-500",
    shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]",
    titleHover: "group-hover:text-blue-400",
    accentText: "text-blue-400",
    accentBg: "bg-blue-500",
    accentBorder: "border-blue-500/40"
  },
  {
    id: 5,
    title: "Yıldız Tekstil Kurumsal Portalı",
    desc: "Geniş çaplı üretim yapan tekstil firması için kurumsal kimlik inşası, web arayüzü geliştirmesi ve UI/UX optimizasyon süreçlerinin yürütülmesi.",
    tech: ["React", "Custom CSS", "SEO"],
    img: "/yildiz.webp",
    link: undefined,
    features: [
      "Kurumsal kimlik ve marka dili inşası",
      "UI/UX optimizasyonlu web arayüzü",
      "SEO odaklı içerik yapısı",
      "Grafik tasarım + web geliştirme entegrasyonu"
    ],
    overlayColor: "bg-rose-500/10",
    hoverBorder: "hover:border-rose-500",
    shadow: "hover:shadow-[0_0_30px_rgba(243,63,118,0.3)]",
    titleHover: "group-hover:text-rose-400",
    accentText: "text-rose-400",
    accentBg: "bg-rose-500",
    accentBorder: "border-rose-500/40"
  },
  {
    id: 6,
    title: "İnteraktif Konsept Tasarımlar",
    desc: "Özel günlere ve kişilere yönelik (örn: elif-dogumgunu-gazete), yüksek animasyonlu, akıcı UI/UX konsept çalışmaları ve niş web deneyimleri.",
    tech: ["React", "Framer Motion", "GitHub Pages"],
    img: "/konsept.webp",
    link: undefined,
    features: [
      "Kişiye özel, yüksek animasyonlu deneyimler",
      "Framer Motion ile akıcı geçişler",
      "Niş, tek-sayfa web deneyimleri",
      "GitHub Pages üzerinde hızlı yayınlama"
    ],
    overlayColor: "bg-purple-500/10",
    hoverBorder: "hover:border-purple-500",
    shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
    titleHover: "group-hover:text-purple-400",
    accentText: "text-purple-400",
    accentBg: "bg-purple-500",
    accentBorder: "border-purple-500/40"
  }
];

type Project = (typeof projectsData)[number];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-white relative z-0">

      <ParticlesBackground />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full px-4 py-5 md:p-6 flex justify-between items-center z-50 backdrop-blur-xl bg-slate-950/80 border-b border-white/10">
        <a href="#" className="text-xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tighter">
          YUSUF<span className="text-white">.DEV</span>
        </a>
        <div className="flex gap-3 md:gap-6 text-sm md:text-base font-medium">
          <a href="#about" className="hover:text-cyan-400 transition">Hakkımda</a>
          <a href="#experience" className="hover:text-cyan-400 transition">Kariyer</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projeler</a>
          <a href="#contact" className="hover:text-cyan-400 transition">İletişim</a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob -z-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000 -z-10"></div>

        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative w-40 h-40 md:w-56 md:h-56 mx-auto mb-8 rounded-full overflow-hidden border-4 border-cyan-500/50 shadow-[0_0_60px_rgba(6,182,212,0.6)] z-10"
        >
          <Image src="/fotografim.webp" alt="Yusuf İslam Aras" fill priority sizes="(min-width: 768px) 224px, 160px" className="object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="z-10 w-full max-w-4xl"
        >
          <span className="px-5 py-2 rounded-full border border-cyan-500/50 bg-cyan-500/10 text-cyan-300 font-bold text-sm tracking-wider mb-6 inline-block shadow-sm shadow-cyan-500/30 uppercase">
             Full-Stack Developer & Software Craftsman
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent tracking-tight">
            Yusuf İslam Aras
          </h1>
          <p className="text-slate-300 text-lg md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Sadece kod yazmıyorum; yüksek trafikli e-ticaret altyapılarından, kompleks SaaS platformlarına kadar <strong className="text-cyan-400 font-semibold">ölçeklenebilir mimariler</strong> inşa ediyorum.
          </p>
          
          <div className="flex gap-6 justify-center flex-wrap mb-16">
            <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-bold transition shadow-lg shadow-cyan-500/40 transform hover:-translate-y-1 text-lg">
              Mimariyi İncele
            </a>
            <a 
              href="/yusuf-islam-aras-cv.pdf?v=2026-10"
              download="yusuf-islam-aras-cv.pdf"
              className="px-8 py-4 bg-slate-900 border-2 border-slate-700 hover:border-cyan-500 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] rounded-xl font-bold transition transform hover:-translate-y-1 flex items-center gap-3 text-slate-300 text-lg"
            >
              <FaDownload /> CV İndir
            </a>
          </div>

          {/* --- HIZLI İSTATİSTİKLER --- */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/10 pt-8 max-w-3xl mx-auto">
             <div className="text-center">
                <h4 className="text-3xl font-bold text-cyan-400">114</h4>
                <p className="text-slate-400 text-sm mt-1">Günlük CRM Kullanıcısı</p>
             </div>
             <div className="text-center">
                <h4 className="text-3xl font-bold text-cyan-400">B2B/B2C</h4>
                <p className="text-slate-400 text-sm mt-1">E-Ticaret Deneyimi</p>
             </div>
             <div className="text-center">
                <h4 className="text-3xl font-bold text-cyan-400">Web + Mobil</h4>
                <p className="text-slate-400 text-sm mt-1">Next.js & React Native</p>
             </div>
             <div className="text-center">
                <h4 className="text-3xl font-bold text-cyan-400">Uçtan Uca</h4>
                <p className="text-slate-400 text-sm mt-1">Sunucu & Veritabanı</p>
             </div>
          </div>
        </motion.div>
      </section>

      {/* --- HAKKIMDA --- */}
      <section id="about" className="py-24 bg-slate-900/40 border-t border-white/5 relative">
        <div className="container mx-auto px-4 max-w-5xl">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-slate-950/80 backdrop-blur-xl p-8 md:p-14 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
            >
                {/* Dekoratif Arka Plan Işığı */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>

                <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3">
                    <span className="text-cyan-400">Hakkımda</span> 
                </h2>
                <div className="text-slate-300 leading-relaxed space-y-6 text-lg md:text-xl font-light">
                    <p>
                        Merhaba, ben Yusuf. <strong className="text-white font-medium"> Bursa</strong> merkezli çalışan, dijital problemlere mühendislik vizyonuyla yaklaşan bir Full-Stack Geliştiriciyim. <strong className="text-white font-medium">Uludağ Üniversitesi Bilgisayar Programcılığı</strong> eğitimimin üzerine, sektörde sağlam ve sürdürülebilir kod mimarileri üretiyorum.
                    </p>
                    <p>
                        Şu anda <strong className="text-white font-medium">Tek İşim Gayrimenkul</strong>&apos;de şirketin kendi CRM platformunu sıfırdan geliştiriyor ve IT altyapısını yönetiyorum. Geliştirdiğim CRM bugün Türkiye genelinde <strong className="text-cyan-400 font-medium">114 emlak danışmanı</strong> tarafından her gün kullanılıyor.
                    </p>
                    <p>
                        Kapsamlı <strong className="text-cyan-400 font-medium">E-Ticaret sistemlerinden</strong>, özel <strong className="text-cyan-400 font-medium">SaaS çözümlerine</strong> kadar geniş bir yelpazede görev aldım. Projelerde sadece arayüzü kodlamakla kalmıyor; <strong className="text-white">C#, ASP.NET Core, SQL</strong> üçgeninde veritabanı optimizasyonunu kurguluyor, <strong className="text-white">React ve Next.js</strong> ile kullanıcıya kusursuz bir deneyim sunuyorum. Sunucu yönetiminden canlıya almaya kadar sürecin her anında kontrol bende.
                    </p>
                    <div className="pt-6 flex items-center gap-3 text-base text-cyan-500 font-mono font-bold bg-cyan-950/30 w-fit max-w-full px-4 py-2 rounded-lg border border-cyan-500/20">
                        <FaMapMarkerAlt className="text-xl"/> Bursa, Türkiye | Remote & Hibrit
                    </div>
                </div>
            </motion.div>
        </div>
      </section>

      {/* --- DENEYİM VE EĞİTİM --- */}
      <section id="experience" className="py-24 container mx-auto px-4 max-w-5xl relative z-10 scroll-mt-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-slate-200">Kariyer & Eğitim Rotası</h2>
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:pl-10 space-y-16">

            {/* TEK İŞİM GAYRİMENKUL */}
            <div className="relative pl-8 md:pl-0">
                <div className="absolute -left-[9px] md:-left-[51px] top-0 w-8 h-8 bg-emerald-500 rounded-full border-[6px] border-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.8)]"></div>
                <div className="bg-slate-900/60 p-8 rounded-2xl border border-white/5 hover:border-emerald-500/40 hover:bg-slate-900/80 transition-all duration-300 group">
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-3"><FaHome className="text-emerald-400"/> Tek İşim Gayrimenkul</h3>
                        <span className="text-sm text-emerald-400 font-mono bg-emerald-900/30 border border-emerald-800/50 px-3 py-1 rounded mt-2 md:mt-0 h-max">Temmuz 2026 - Halen</span>
                    </div>
                    <h4 className="text-xl text-emerald-100/70 mb-4 font-medium">Bilişim Uzmanı (IT & Yazılım Geliştirme)</h4>
                    <ul className="text-slate-400 list-none space-y-3 text-base md:text-lg">
                        <li className="flex gap-2"><span className="text-emerald-500">▹</span> Türkiye genelinde 114 danışmanın her gün kullandığı gayrimenkul CRM&apos;ini tek geliştirici olarak sıfırdan geliştiriyorum: portföy, müşteri, fırsat (lead), takvim ve raporlama modülleri.</li>
                        <li className="flex gap-2"><span className="text-emerald-500">▹</span> Müşteri taleplerini portföylerle otomatik eşleştiren modül ve Leaflet ile harita tabanlı Keşfet ekranı.</li>
                        <li className="flex gap-2"><span className="text-emerald-500">▹</span> Supabase Auth, rol tabanlı yetkilendirme ve PostgreSQL Row Level Security ile veritabanı seviyesinde veri güvenliği.</li>
                        <li className="flex gap-2"><span className="text-emerald-500">▹</span> Sahadaki danışmanlar için mobil öncelikli PWA, şirket web siteleri, sunucu/panel yönetimi ve React Native & Expo ile mobil uygulamalar.</li>
                    </ul>
                    <div className="flex flex-wrap gap-2 text-xs font-bold mt-6">
                        {["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS", "Leaflet"].map((techItem) => (
                          <span key={techItem} className="px-3 py-1.5 bg-slate-950 border border-slate-700/50 rounded-md text-emerald-300 shadow-sm">{techItem}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* ŞAHİN LOJİSTİK */}
            <div className="relative pl-8 md:pl-0">
                <div className="absolute -left-[9px] md:-left-[51px] top-0 w-8 h-8 bg-cyan-500 rounded-full border-[6px] border-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.8)] flex items-center justify-center"></div>
                <div className="bg-slate-900/60 p-8 rounded-2xl border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900/80 transition-all duration-300 group">
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-3"><FaBriefcase className="text-cyan-400"/> Şahin Lojistik</h3>
                        <span className="text-sm text-cyan-400 font-mono bg-cyan-900/30 border border-cyan-800/50 px-3 py-1 rounded mt-2 md:mt-0 h-max">2025 (Full Remote)</span>
                    </div>
                    <h4 className="text-xl text-cyan-100/70 mb-4 font-medium">Full-Stack Yazılım Geliştirici</h4>
                    <ul className="text-slate-400 list-none space-y-3 text-base md:text-lg">
                        <li className="flex gap-2"><span className="text-cyan-500">▹</span> Lojistik operasyonları için kritik veri akışlarını yöneten ASP.NET Web API backend mimarisinin inşası.</li>
                        <li className="flex gap-2"><span className="text-cyan-500">▹</span> Yüksek hacimli veriler için veritabanı şema tasarımı ve gelişmiş sorgu optimizasyonları.</li>
                        <li className="flex gap-2"><span className="text-cyan-500">▹</span> Tamamen uzaktan (Remote) çevik yönetim (Agile) ile modüllerin zamanında teslimi.</li>
                    </ul>
                </div>
            </div>

            {/* AIF BİLİŞİM */}
            <div className="relative pl-8 md:pl-0">
                <div className="absolute -left-[9px] md:-left-[51px] top-0 w-8 h-8 bg-blue-500 rounded-full border-[6px] border-slate-950 shadow-[0_0_20px_rgba(59,130,246,0.8)]"></div>
                <div className="bg-slate-900/60 p-8 rounded-2xl border border-white/5 hover:border-blue-500/40 hover:bg-slate-900/80 transition-all duration-300 group">
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-3"><FaBuilding className="text-blue-400"/> AIF Bilişim ve Danışmanlık</h3>
                        <span className="text-sm text-blue-400 font-mono bg-blue-900/30 border border-blue-800/50 px-3 py-1 rounded mt-2 md:mt-0 h-max">2024 - 2025</span>
                    </div>
                    <h4 className="text-xl text-blue-100/70 mb-4 font-medium">Full-Stack Yazılım Geliştirici</h4>
                    <ul className="text-slate-400 list-none space-y-3 text-base md:text-lg">
                        <li className="flex gap-2"><span className="text-blue-500">▹</span> B2B odaklı kurumsal projelerde C# / ASP.NET mimarisi ile güvenli sunucu tarafı kodlaması.</li>
                        <li className="flex gap-2"><span className="text-blue-500">▹</span> React.js ile state yönetimi yapılarak asenkron çalışan dinamik müşteri arayüzlerinin oluşturulması.</li>
                        <li className="flex gap-2"><span className="text-blue-500">▹</span> E-Ticaret ödeme sistemleri ve harici RESTful API entegrasyonlarının başarılı şekilde gerçekleştirilmesi.</li>
                    </ul>
                </div>
            </div>

            {/* ULUDAĞ ÜNİVERSİTESİ */}
            <div className="relative pl-8 md:pl-0">
                 <div className="absolute -left-[9px] md:-left-[51px] top-0 w-8 h-8 bg-purple-500 rounded-full border-[6px] border-slate-950 shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>
                <div className="bg-slate-900/60 p-8 rounded-2xl border border-white/5 hover:border-purple-500/40 hover:bg-slate-900/80 transition-all duration-300">
                    <div className="flex flex-col md:flex-row justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white flex items-center gap-3"><FaGraduationCap className="text-purple-400"/> Uludağ Üniversitesi</h3>
                        <span className="text-sm text-purple-400 font-mono bg-purple-900/30 border border-purple-800/50 px-3 py-1 rounded mt-2 md:mt-0 h-max">2023 - 2025</span>
                    </div>
                    <h4 className="text-xl text-purple-100/70 mb-4 font-medium">Bilgisayar Programcılığı</h4>
                    <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                        Nesne Yönelimli Programlama (OOP), Algoritma Analizi ve Veritabanı Yönetimi üzerine kapsamlı eğitim. Teorik bilginin kurumsal düzeydeki projelere (SQL, C#, Web Mimarileri) pratik olarak entegre edilmesi süreci.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* --- TEKNOLOJİLER --- */}
      <section className="py-28 bg-slate-950/90 border-y border-cyan-500/20 relative overflow-hidden">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Teknoloji Cephaneliği</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-5xl mx-auto">
            {techStack.map(({ name, icon: Icon }) => (
              <motion.div key={name} whileHover={{scale: 1.1, color: "#22d3ee"}} className="flex flex-col items-center justify-center gap-4 text-slate-400 transition p-6 bg-slate-900/50 rounded-2xl border border-white/5 w-36 md:w-44 text-center">
                <Icon className="text-5xl md:text-6xl" /> <span className="text-base md:text-lg font-bold">{name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJELER --- */}
      <section id="projects" className="py-32 container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white tracking-tight">Kritik Projeler</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Basit web sitelerinden ziyade; veri güvenliği, yüksek trafik yönetimi ve algoritmik iş akışları gerektiren uygulamalar.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`${project.title} detaylarını gör`}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              whileHover={{ y: -12, scale: 1.02 }}
              className={`bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 ${project.hoverBorder} ${project.shadow} flex flex-col`}
            >
              <div className="h-60 w-full overflow-hidden relative">
                 <div className={`absolute inset-0 ${project.overlayColor} group-hover:bg-transparent transition-all duration-500 z-10`}></div>
                 <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 flex items-center justify-center gap-2 text-white font-bold tracking-wide">
                    <FaSearch /> Detayları Gör
                 </div>
                 {project.portrait ? (
                   <>
                     {/* Dikey (mobil) ekran görüntüsü: kırpmadan, bulanık arka plan üzerinde */}
                     <Image src={project.img} alt="" aria-hidden fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover scale-125 blur-2xl opacity-60" />
                     <div className="absolute inset-0 flex items-center justify-center py-3">
                       <Image src={project.img} alt={project.title} width={921} height={2048} sizes="120px" className="h-full w-auto rounded-xl border border-white/20 shadow-2xl transition-transform duration-700 group-hover:scale-105" />
                     </div>
                   </>
                 ) : (
                   <Image src={project.img} alt={project.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
                 )}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className={`text-2xl font-bold mb-4 transition ${project.titleHover}`}>
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-8 leading-relaxed text-base flex-1">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-bold mt-auto">
                  {project.tech.map((techItem, index) => (
                    <span key={index} className="px-3 py-1.5 bg-slate-950 border border-slate-700/50 rounded-md text-cyan-300 shadow-sm">
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- PROJE DETAY MODAL --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Kapat"
                autoFocus
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-950 border border-white/10 flex items-center justify-center text-white transition"
              >
                <FaTimes />
              </button>

              {selectedProject.portrait ? (
                <div className="h-[28rem] md:h-[34rem] w-full overflow-hidden relative">
                  <Image src={selectedProject.img} alt="" aria-hidden fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover scale-125 blur-2xl opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center py-6">
                    <Image src={selectedProject.img} alt={selectedProject.title} width={921} height={2048} sizes="260px" className="h-full w-auto rounded-2xl border border-white/20 shadow-2xl" />
                  </div>
                </div>
              ) : (
                <div className="h-64 md:h-80 w-full overflow-hidden relative">
                  <div className={`absolute inset-0 ${selectedProject.overlayColor} z-10`}></div>
                  <Image src={selectedProject.img} alt={selectedProject.title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
                </div>
              )}

              <div className="p-8 md:p-10">
                <h3 className={`text-3xl font-extrabold mb-4 ${selectedProject.accentText}`}>
                  {selectedProject.title}
                </h3>
                <p className="text-slate-300 leading-relaxed text-lg mb-8">
                  {selectedProject.desc}
                </p>

                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Öne Çıkan Özellikler</h4>
                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {selectedProject.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300 text-sm md:text-base">
                      <FaCheckCircle className={`mt-1 flex-shrink-0 ${selectedProject.accentText}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 text-xs font-bold mb-8">
                  {selectedProject.tech.map((techItem, index) => (
                    <span key={index} className="px-3 py-1.5 bg-slate-950 border border-slate-700/50 rounded-md text-cyan-300 shadow-sm">
                      {techItem}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 text-white ${selectedProject.accentBg} hover:opacity-90 shadow-lg`}
                    >
                      <FaExternalLinkAlt /> Canlı Siteyi Ziyaret Et
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`px-6 py-3 rounded-xl font-bold transition text-slate-300 border ${selectedProject.accentBorder} hover:bg-white/5`}
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FOOTER --- */}
      <footer id="contact" className="px-4 py-20border-t border-cyan-500/20 bg-slate-950 text-center relative z-10">
        <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Dijitalde Bir İz Bırakalım.</h2>
        <p className="text-slate-400 mb-10 max-w-xl mx-auto text-lg">Yeni bir projeye mi ihtiyacın var? Fikirlerini güçlü, güvenli ve modern bir koda dönüştürmek için bana ulaşabilirsin.</p>
        <div className="flex justify-center gap-10 text-4xl mb-12">
            <a href="https://github.com/YusufIslamAras" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-500 hover:text-cyan-400 hover:scale-125 transition transform"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/yusuf-islam-aras/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-500 hover:text-cyan-400 hover:scale-125 transition transform"><FaLinkedin /></a>
            <a href="mailto:yusufislamaras08@gmail.com" aria-label="E-posta gönder" className="text-slate-500 hover:text-cyan-400 hover:scale-125 transition transform"><FaEnvelope /></a>
        </div>
        <a href="mailto:yusufislamaras08@gmail.com" className="inline-block mb-10 font-mono text-cyan-400 hover:text-cyan-300 transition break-all">yusufislamaras08@gmail.com</a>
        <p className="text-slate-600 font-medium">© {new Date().getFullYear()} Yusuf İslam Aras. Kodlandı & <span className="text-cyan-500">Next.js</span> ile ayağa kaldırıldı.</p>
      </footer>
    </main>
  );
}
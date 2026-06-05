/**
 * ============================================================
 *  SITE AYARLARI — Değişikliklerin çoğunu BURADAN yapabilirsiniz
 * ============================================================
 *
 * Fotoğraf eklemek için:
 *   1. Görseli `public/` klasörüne at (ör. public/hero.jpg)
 *   2. Aşağıda yolu `/hero.jpg` şeklinde yaz
 *
 * Blog, yorum ve randevular admin panelden yönetilir: /admin
 */

export const siteConfig = {
  /** Site sahibi adı */
  name: "Dyt. Aylin Yılmaz",

  /** Google / tarayıcı sekmesi başlığı */
  seo: {
    title: "Dyt. Aylin Yılmaz | Uzman Diyetisyen & Beslenme Danışmanı",
    description:
      "Bilimsel temelli, kişiye özel beslenme programları ile sağlıklı yaşam yolculuğunuzda profesyonel destek. Online randevu alın.",
    keywords: [
      "diyetisyen",
      "beslenme danışmanı",
      "kilo verme",
      "sağlıklı beslenme",
      "online diyet",
      "sporcu beslenmesi",
    ],
  },

  /** İletişim bilgileri */
  contact: {
    address: "Atatürk Bulvarı No:42, Çankaya, Ankara",
    phone: "+90 (312) 555 12 34",
    email: "info@aylinyilmaz.com",
    hoursShort: "Pzt-Cmt: 09:00 - 18:00",
    hours: [
      "Pazartesi - Cumartesi: 09:00 - 18:00",
      "Pazar: Kapalı",
    ],
  },

  /** Sosyal medya linkleri (# bırakırsan gizlenmez, sadece # olur) */
  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
    twitter: "#",
  },

  /** Ana sayfa hero alanı */
  hero: {
    /** public/ klasöründeki foto veya internet linki */
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80",
    badge: "Uzman Diyetisyen & Beslenme Danışmanı",
    title: "Sağlıklı Yaşam Yolculuğunuzda",
    titleHighlight: "Yanınızdayım",
    subtitle:
      "Bilimsel temelli, kişiye özel beslenme programları ile sağlıklı yaşam hedeflerinize ulaşmanız için profesyonel destek sunuyorum.",
  },

  /** Hakkımda bölümü */
  about: {
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80",
    title: "Sağlığınız İçin Buradayım",
    experienceYears: "12+",
    paragraphs: [
      "Hacettepe Üniversitesi Beslenme ve Diyetetik bölümünden mezun olduktan sonra klinik beslenme alanında yüksek lisansımı tamamladım.",
      "12 yılı aşkın deneyimimle binlerce danışanıma sağlıklı yaşam yolculuklarında eşlik ettim. Her bireyin benzersiz olduğuna inanıyor, bilimsel temelli ve kişiye özel beslenme programları hazırlıyorum.",
    ],
  },

  /** Footer kısa metin */
  footer: {
    about:
      "Bilimsel temelli beslenme danışmanlığı ile sağlıklı yaşam yolculuğunuzda yanınızdayım. Kişiye özel programlar, sürdürülebilir sonuçlar.",
    copyright: "© 2026 Tüm Hakları Saklıdır.",
    developer: "DemirelCode",
  },

  /** Google Maps embed linki */
  maps: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3060.0!2d32.8597!3d39.9208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU1JzE0LjkiTiAzMsKwNTEnMzQuOSJF!5e0!3m2!1str!2str!4v1",
  },
};

/** İstatistikler (Hakkımda bölümü) */
export const stats = [
  { label: "Danışan Sayısı", value: 2500, suffix: "+" },
  { label: "Yıllık Deneyim", value: 12, suffix: "" },
  { label: "Başarı Oranı", value: 98, suffix: "%" },
];

/** Eğitim, uzmanlık, sertifikalar */
export const credentials = [
  {
    title: "Eğitim",
    items: [
      "Hacettepe Üniversitesi Beslenme ve Diyetetik",
      "Yüksek Lisans - Klinik Beslenme",
    ],
  },
  {
    title: "Uzmanlık Alanları",
    items: [
      "Kilo Yönetimi",
      "Sporcu Beslenmesi",
      "Gebelik Beslenmesi",
      "Metabolik Hastalıklar",
    ],
  },
  {
    title: "Sertifikalar",
    items: [
      "Türkiye Diyetisyenler Derneği Üyesi",
      "Sporcu Beslenmesi Sertifikası",
      "Online Danışmanlık Sertifikası",
    ],
  },
];

/** Hizmetler listesi */
export const services = [
  {
    id: 1,
    title: "Kilo Verme",
    description:
      "Bilimsel temelli, sürdürülebilir kilo verme programları ile hedeflerinize ulaşın.",
    icon: "scale",
  },
  {
    id: 2,
    title: "Kilo Alma",
    description: "Sağlıklı kilo alımı için kişiye özel beslenme planları.",
    icon: "trending-up",
  },
  {
    id: 3,
    title: "Sporcu Beslenmesi",
    description:
      "Performansınızı artıracak profesyonel sporcu beslenme danışmanlığı.",
    icon: "dumbbell",
  },
  {
    id: 4,
    title: "Kurumsal Danışmanlık",
    description: "Şirketiniz için kurumsal beslenme ve wellness programları.",
    icon: "building",
  },
  {
    id: 5,
    title: "Gebelik Beslenmesi",
    description:
      "Anne ve bebek sağlığı için özel gebelik beslenme programları.",
    icon: "heart",
  },
  {
    id: 6,
    title: "Online Diyet Programı",
    description:
      "Evden takip edebileceğiniz online diyet ve danışmanlık hizmeti.",
    icon: "monitor",
  },
];

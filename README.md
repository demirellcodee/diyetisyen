# Diyetisyen Web Sitesi

Modern, premium görünümlü diyetisyen web sitesi. Next.js 16, Tailwind CSS 4 ve SQLite ile geliştirilmiştir.

## Özellikler

- Premium responsive tasarım (beyaz, krem, bej, yumuşak yeşil tonları)
- Hero içine entegre glassmorphism navbar
- Hakkımda, Hizmetler, Sağlıklı Öğünler bölümleri
- Yönetilebilir blog sistemi (CRUD)
- Yorum sistemi (kullanıcı düzenleme/silme, admin onay/gizleme)
- Takvim tabanlı randevu sistemi
- İletişim formu ve Google Maps
- WhatsApp entegrasyonu
- Dark / Light mode
- Scroll animasyonları, progress bar, back to top
- SEO uyumlu blog URL yapısı

## Kurulum

```bash
npm install
npm run dev
```

Site: http://localhost:3000
Admin Panel: http://localhost:3000/admin

## Admin Giriş

- Varsayılan şifre: `admin123`
- `.env.local` dosyasından `ADMIN_PASSWORD` ile değiştirilebilir

## Ortam Değişkenleri

`.env.local` dosyasını düzenleyin:

```
ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key
NEXT_PUBLIC_WHATSAPP_NUMBER=905551234567
```

## Teknolojiler

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- SQLite (better-sqlite3)
- next-themes

---

© 2026 Tasarım ve Kodlama: DemirelCode

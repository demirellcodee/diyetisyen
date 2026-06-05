# Siteyi Nasıl Değiştirirsin?

## Tek dosyadan düzenleme (en kolay)

Çoğu metin, iletişim bilgisi ve fotoğraf yolu burada:

```
src/config/site.ts
```

Bu dosyayı aç, değerleri değiştir, kaydet. Sayfa otomatik yenilenir.

---

## Fotoğraf ekleme

1. Fotoğrafı şu klasöre koy: `public/`
2. Örnek: `public/hero.jpg`
3. `site.ts` içinde yolu yaz: `"/hero.jpg"`

---

## Öğünler (yemek kartları)

Dosya: `src/lib/data/meals.ts`

---

## Blog, yorum, randevu

Admin panel: http://localhost:3000/admin

---

## GitHub'a yükleme (GitHub Desktop)

1. GitHub Desktop → File → Add local repository
2. Klasör: `C:\Users\Huaweı\OneDrive\Desktop\diyetisyen`
3. Publish repository

### Sonraki değişiklikler

1. Değişiklik yap → kaydet
2. GitHub Desktop → commit mesajı yaz → Commit
3. Push origin

---

## Canlı yayın (Vercel)

1. vercel.com → GitHub ile giriş
2. diyetisyen reposunu import et → Deploy
3. Her push sonrası site otomatik güncellenir

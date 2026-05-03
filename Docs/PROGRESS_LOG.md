# CineMatch — Progress Log

> Bu dosya her oturum sonunda güncellenir.
> Amaç: Bağlamı korumak, neyin bittiğini ve sıradakini netleştirmek.

---

## Genel Durum

- **Proje adı:** CineMatch
- **Başlangıç tarihi:** (ilk commit tarihine göre güncellenecek)
- **Aktif branch:** main
- **Deploy durumu:** Henüz deploy edilmedi

---

## Tamamlanan Oturumlar

### Oturum 1 — Planlama ve Kurulum Hazırlığı
**Tarih:** —
**Süre:** ~45 dk

#### Yapılanlar
- [x] Tech stack kararlaştırıldı (React + Vite / Node.js + Express / MongoDB Atlas)
- [x] Kullanıcı auth yöntemi belirlendi: e-posta + şifre (JWT)
- [x] Film verisi kaynağı belirlendi: TMDB API
- [x] Hosting kararlaştırıldı: Vercel (frontend) + Railway (backend)
- [x] Sistem mimarisi diyagramı çizildi
- [x] MongoDB şeması tasarlandı (Users, Reviews, Watchlist)
- [x] API endpoint listesi oluşturuldu
- [x] PROJECT_OVERVIEW.md oluşturuldu
- [x] PROGRESS_LOG.md oluşturuldu
- [ ] GitHub reposu oluşturulacak ve ilk commit atılacak

#### Öğrenilen Kavramlar
- **Full-stack mimari:** Frontend ve backend'in ayrı servisler olarak nasıl çalıştığı
- **REST API:** Frontend'in backend'e nasıl HTTP istekleri attığı
- **JWT:** Stateless kimlik doğrulamanın session'a göre avantajları
- **MongoDB Atlas:** Bulut tabanlı NoSQL veritabanı, ücretsiz tier
- **TMDB API:** Film verisi için harici servis kullanmanın avantajları

#### Alınan Kararlar
| Konu | Karar | Gerekçe |
|------|-------|---------|
| Film verisi depolama | Sadece tmdbId sakla | Atlas'ın 512MB limitini aşmamak, veri güncelliği |
| State yönetimi | Zustand | Redux'tan daha az boilerplate |
| Auth | JWT | Stateless, ölçeklenebilir |

---

## Sıradaki Oturum — Oturum 2

### Hedef
Backend projesini sıfırdan kurmak ve çalışır hale getirmek.

### Yapılacaklar (sırayla)
1. GitHub reposu oluştur, ilk commit at
2. `server/` klasörünü kur: `npm init`, paketleri yükle
3. `index.js` — Express sunucusu kur, test endpoint yaz
4. `config/db.js` — MongoDB Atlas bağlantısı
5. `.env` ve `.gitignore` dosyalarını hazırla
6. `models/` — User, Review, Watchlist şemalarını yaz
7. `middleware/auth.js` — JWT doğrulama
8. `controllers/authController.js` + `routes/auth.js` — kayıt/giriş endpoint'leri
9. Postman veya Thunder Client ile test et

### Bilinmesi Gerekenler
- MongoDB Atlas hesabı açılması ve connection string alınması gerekiyor
- TMDB API key alınması gerekiyor (themoviedb.org → Settings → API)
- Node.js 20+ kurulu olmalı (`node -v` ile kontrol)

---

## Bilinen Sorunlar / Notlar

*Henüz sorun yok — proje planlama aşamasında.*

---

## Referanslar

| Kaynak | Link |
|--------|------|
| TMDB API Docs | https://developer.themoviedb.org/docs |
| MongoDB Atlas | https://www.mongodb.com/atlas |
| Railway | https://railway.app |
| Vercel | https://vercel.com |
| JWT açıklaması | https://jwt.io/introduction |

---

*Son güncelleme: Oturum 1 sonu*

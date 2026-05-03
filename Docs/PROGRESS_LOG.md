# CineMatch — Progress Log

> Bu dosya her oturum sonunda güncellenir.
> Amaç: Bağlamı korumak, neyin bittiğini ve sıradakini netleştirmek.

---

## Genel Durum

- **Proje adı:** CineMatch
- **Başlangıç tarihi:** 03.05.2026
- **Aktif branch:** main
- **Deploy durumu:** Henüz deploy edilmedi

---

## Tamamlanan Oturumlar

### Oturum 1 — Planlama ve Kurulum Hazırlığı
**Tarih:** 03.05.2026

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
- [x] GitHub reposu oluşturuldu (Private), ilk commit atıldı
- [x] .gitignore oluşturuldu

#### Öğrenilen Kavramlar
- Full-stack mimari: Frontend ve backend'in ayrı servisler olarak nasıl çalıştığı
- REST API: Frontend'in backend'e nasıl HTTP istekleri attığı
- JWT: Stateless kimlik doğrulamanın session'a göre avantajları
- MongoDB Atlas: Bulut tabanlı NoSQL veritabanı, ücretsiz tier
- TMDB API: Film verisi için harici servis kullanmanın avantajları

#### Alınan Kararlar
| Konu | Karar | Gerekçe |
|------|-------|---------|
| Film verisi depolama | Sadece tmdbId sakla | Atlas'ın 512MB limitini aşmamak, veri güncelliği |
| State yönetimi | Zustand | Redux'tan daha az boilerplate |
| Auth | JWT | Stateless, ölçeklenebilir |

---

### Oturum 2 — Backend Kurulumu ve Auth Sistemi
**Tarih:** 03.05.2026

#### Yapılanlar
- [x] MongoDB Atlas hesabı açıldı, cluster kuruldu (ücretsiz M0)
- [x] TMDB API key alındı
- [x] `server/` klasörü kuruldu, npm init yapıldı
- [x] Gerekli paketler yüklendi: express, mongoose, dotenv, cors, bcryptjs, jsonwebtoken, axios
- [x] nodemon devDependency olarak eklendi
- [x] `server/index.js` — Express sunucusu kuruldu
- [x] `server/config/db.js` — MongoDB bağlantısı kuruldu
- [x] `server/models/User.js` — Kullanıcı şeması (bcrypt hook ile)
- [x] `server/models/Review.js` — Yorum şeması
- [x] `server/models/Watchlist.js` — İzleme listesi şeması
- [x] `server/middleware/auth.js` — JWT doğrulama middleware'i
- [x] `server/controllers/authController.js` — Register, login, getMe
- [x] `server/routes/auth.js` — Auth route'ları
- [x] Thunder Client ile tüm auth endpoint'leri test edildi ✓
- [x] GitHub'a commit atıldı: `feat: backend kurulumu ve auth sistemi tamamlandı`

#### Karşılaşılan Sorunlar ve Çözümler
| Sorun | Çözüm |
|-------|-------|
| Express 5'te `next is not a function` hatası | bcryptjs pre-save hook'unda `next` parametresi kaldırıldı |
| Windows'ta `mkdir` çoklu klasör hatası | Klasörler tek tek oluşturuldu |
| `npm run dev` çalışmıyor | Terminal `server/` klasöründe değildi |

#### Öğrenilen Kavramlar
- `package.json` — projenin kimlik kartı, bağımlılıkları tutar
- `npm install --save-dev` — sadece geliştirme ortamında kullanılan paketler
- `nodemon` — dosya değişikliklerini izler, sunucuyu otomatik yeniden başlatır
- `async/await` — asenkron işlemleri (DB sorguları) yönetmek için
- `try/catch` — hata yakalama
- Mongoose şemaları — MongoDB koleksiyonlarının yapısını tanımlar
- `bcryptjs` — şifre hashleme, düz metin asla saklanmaz
- JWT flow — token oluşturma, header'dan okuma, doğrulama
- Middleware — istekler endpoint'e ulaşmadan önce çalışan fonksiyonlar
- CORS — farklı portlardaki servisler arası iletişime izin verir

---

## Sıradaki Oturum — Oturum 3

### Hedef
TMDB API entegrasyonu ve film endpoint'lerini yazmak.

### Yapılacaklar (sırayla)
1. `server/services/tmdbService.js` — TMDB API servis katmanı
2. `server/controllers/movieController.js` — film arama, keşfet, detay, platformlar
3. `server/routes/movies.js` — film route'ları
4. `index.js`'e movie route'u ekle
5. Thunder Client ile test et
6. `server/controllers/reviewController.js` + `routes/reviews.js`
7. `server/controllers/watchlistController.js` + `routes/watchlist.js`
8. Tüm endpoint'leri test et
9. GitHub'a commit at

### Bilinmesi Gerekenler
- TMDB API key `.env`'de `TMDB_API_KEY` olarak tanımlı
- TMDB base URL: `https://api.themoviedb.org/3`
- Film keşfetme: `/discover/movie`, arama: `/search/movie`, detay: `/movie/{id}`, platformlar: `/movie/{id}/watch/providers`
- Türkiye için platform verisi: `TR` bölge kodu kullanılacak

---

## Proje Dosya Yapısı — Mevcut Durum

```
cinematch/
├── Docs/
│   ├── PROJECT_OVERVIEW.md
│   └── PROGRESS_LOG.md
├── server/
│   ├── config/
│   │   └── db.js           ✅
│   ├── controllers/
│   │   └── authController.js ✅
│   ├── middleware/
│   │   └── auth.js         ✅
│   ├── models/
│   │   ├── User.js         ✅
│   │   ├── Review.js       ✅
│   │   └── Watchlist.js    ✅
│   ├── routes/
│   │   └── auth.js         ✅
│   ├── services/           (boş)
│   ├── .env                ✅ (git'e gitmez)
│   ├── index.js            ✅
│   └── package.json        ✅
├── .gitignore              ✅
└── (client/ henüz kurulmadı)
```

---

## Bilinen Sorunlar / Notlar

- Express 5 kullanılıyor (npm'den varsayılan gelen), bazı sözdizimi farklılıkları olabilir
- `node_modules/` ve `.env` git'e gitmiyor, doğru

---

## Önemli Bilgiler

| Bilgi | Değer |
|-------|-------|
| MongoDB cluster | `cinematch.brcpzmp.mongodb.net` |
| MongoDB kullanıcı | `cinematch_user` |
| Backend port | `5000` |
| Frontend port (geliştirme) | `5173` (Vite varsayılanı) |

---

## Referanslar

| Kaynak | Link |
|--------|------|
| TMDB API Docs | https://developer.themoviedb.org/docs |
| MongoDB Atlas | https://www.mongodb.com/atlas |
| Railway | https://railway.app |
| Vercel | https://vercel.com |
| JWT açıklaması | https://jwt.io/introduction |
| Express 5 değişiklikleri | https://expressjs.com/en/guide/migrating-5.html |

---

*Son güncelleme: Oturum 2 sonu*

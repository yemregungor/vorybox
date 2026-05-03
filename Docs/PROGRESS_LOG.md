# Vorybox — Progress Log

> Bu dosya her oturum sonunda güncellenir.
> Amaç: Bağlamı korumak, neyin bittiğini ve sıradakini netleştirmek.

---

## Genel Durum

- **Proje adı:** Vorybox (eski adı: CineMatch)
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
- [x] PROJECT_OVERVIEW.md ve PROGRESS_LOG.md oluşturuldu
- [x] GitHub reposu oluşturuldu (Private), ilk commit atıldı
- [x] .gitignore oluşturuldu

---

### Oturum 2 — Backend Kurulumu ve Auth Sistemi
**Tarih:** 03.05.2026

#### Yapılanlar
- [x] MongoDB Atlas hesabı açıldı, cluster kuruldu (ücretsiz M0)
- [x] TMDB API key alındı
- [x] `server/` klasörü kuruldu, npm init yapıldı
- [x] Paketler yüklendi: express, mongoose, dotenv, cors, bcryptjs, jsonwebtoken, axios, nodemon
- [x] `server/index.js` — Express sunucusu kuruldu
- [x] `server/config/db.js` — MongoDB bağlantısı kuruldu
- [x] `server/models/User.js` — Kullanıcı şeması
- [x] `server/models/Review.js` — Yorum şeması (likes alanı dahil)
- [x] `server/models/Watchlist.js` — İzleme listesi şeması
- [x] `server/middleware/auth.js` — JWT doğrulama middleware
- [x] `server/controllers/authController.js` — register, login, getMe
- [x] `server/routes/auth.js` — Auth route'ları
- [x] Thunder Client ile tüm auth endpoint'leri test edildi ✓

#### Karşılaşılan Sorunlar
| Sorun | Çözüm |
|-------|-------|
| Express 5'te `next is not a function` | bcryptjs pre-save hook'unda `next` kaldırıldı |
| Windows'ta `mkdir` çoklu klasör hatası | Klasörler tek tek oluşturuldu |

---

### Oturum 3 — TMDB Entegrasyonu ve Tüm API Endpoint'leri
**Tarih:** 03.05.2026

#### Yapılanlar
- [x] `server/services/tmdbService.js` — TMDB API servis katmanı
  - discoverMovies, searchMovies, getMovieDetail, getWatchProviders
  - getGenres, getTrending, getSimilarMovies
- [x] `server/controllers/movieController.js` — Film endpoint'leri
  - getGenres, discoverMovies, searchMovies, getMovieDetail
  - getWatchProviders, getTrending, getSimilarMovies, getRecommendations
- [x] `server/routes/movies.js` — Film route'ları
- [x] `server/controllers/reviewController.js` — Yorum CRUD + beğeni sistemi
  - getReviews, addReview, updateReview, deleteReview, getMyReviews, toggleLike
- [x] `server/routes/reviews.js` — Yorum route'ları
- [x] `server/controllers/watchlistController.js` — Watchlist CRUD
- [x] `server/routes/watchlist.js` — Watchlist route'ları
- [x] Thunder Client ile tüm endpoint'ler test edildi ✓
- [x] Kişiselleştirilmiş öneri algoritması (izleme geçmişine göre tür analizi)

---

### Oturum 4 — Frontend, Tasarım ve Özellikler
**Tarih:** 03.05.2026

#### Yapılanlar
- [x] `client/` — React + Vite projesi kuruldu
- [x] Paketler: axios, react-router-dom, zustand, tailwindcss, lucide-react
- [x] `client/src/services/api.js` — Axios instance (JWT interceptor ile)
- [x] `client/src/store/authStore.js` — Zustand auth state
- [x] `client/src/store/movieStore.js` — Zustand film state (trending, recommendations, pagination)
- [x] `client/src/components/Navbar.jsx` — Sticky navbar, lucide ikonlar, glassmorphism
- [x] `client/src/pages/Login.jsx` — Giriş sayfası
- [x] `client/src/pages/Register.jsx` — Kayıt sayfası
- [x] `client/src/pages/Home.jsx` — Ana sayfa
  - Hero banner (dönen backdrop sistemi — trend filmlerden)
  - Gradient başlık efekti
  - Film arama
  - Tür filtreleri (pill butonlar, yatay scroll)
  - Minimum puan slider (toggle panel)
  - Trend filmler bölümü (sıralama numarasıyla)
  - Kişiselleştirilmiş öneriler bölümü
  - Film grid (sayfalama ile)
  - Arama temizle butonu
- [x] `client/src/pages/MovieDetail.jsx` — Film detay sayfası
  - Backdrop, poster, meta bilgiler (lucide ikonlar)
  - Yönetmen ve oyuncu kadrosu
  - Watchlist butonları (3 durum)
  - Streaming platformları (platform ana sayfasına link)
  - Fragman modal (YouTube embed)
  - Benzer filmler
  - Yorum sistemi (puan slider + metin)
  - Beğeni sistemi (toggle, 👍)
- [x] `client/src/pages/Watchlist.jsx` — İzleme listesi
- [x] `client/src/pages/Profile.jsx` — Kullanıcı profili
- [x] Custom scrollbar (tema uyumlu, hover'da kırmızı)
- [x] Proje adı CineMatch → **Vorybox** olarak güncellendi
  - package.json dosyaları güncellendi
  - index.html title güncellendi (lang="tr" de eklendi)
  - Navbar logosu güncellendi

#### Tasarım Kararları
- Renk paleti: koyu gri (#030712 tabanlı) + kırmızı aksanlar — deploy sonrası revize edilecek
- Sinema afişi stili — dönen backdrop hero
- Scrollbar: tema uyumlu
- Lucide React ikonlar
- Film kartları: sinematik hover overlay
- Filtre paneli varsayılan gizli, toggle ile açılıyor

#### Bilinen Kısıtlamalar
- Platform linkleri film-spesifik değil, platformun ana sayfasına gidiyor (TMDB'nin veri sınırı)
- Yönetmen/oyuncu araması henüz yok (sadece film adı) — ileride eklenecek
- Mobil optimizasyon deploy sonrasına bırakıldı

---

## Sıradaki Oturum — Oturum 5

### Hedef
Deploy öncesi son hazırlıklar ve deploy.

### Yapılacaklar (sırayla)
1. `server/.env.example` dosyası oluştur
2. `README.md` oluştur
3. SEO — meta tags, Open Graph, sayfa başlıkları
4. Railway'de backend deploy
5. MongoDB Atlas IP whitelist güncelle (0.0.0.0/0 — Railway için)
6. Vercel'de frontend deploy
7. Frontend `.env` production URL'i güncelle (VITE_API_URL)
8. Son testler (production ortamında)

### Deploy Sonrası Yapılacaklar
- Tasarım & renk revizyonu (production'da gerçek cihazda görünce karar verilecek)
- Mobil uyumluluk iyileştirmeleri
- Mobil scrollbar gizleme
- Yönetmen/oyuncu araması
- Daha fazla özellik (beğeni sistemi genişletme, koleksiyonlar vb.)
- Mobil uygulama (React Native — backend aynen kullanılacak)

### Notlar
- İki terminal açık olmalı: `server/` → `npm run dev`, `client/` → `npm run dev`
- MongoDB şifresi ve TMDB API key `Docs/text.txt` dosyasında
- Express 5 kullanılıyor — bazı middleware farklılıkları olabilir
- Proje adı Vorybox, GitHub repo adı hâlâ `cinematch` (değiştirilebilir)

---

## Proje Dosya Yapısı — Mevcut Durum

```
cinematch/                          ← GitHub repo adı (Vorybox olarak güncellenebilir)
├── Docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── PROGRESS_LOG.md
│   └── text.txt                    ← MongoDB şifresi + TMDB API key (git'e gitmiyor)
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx          ✅
│   │   ├── pages/
│   │   │   ├── Home.jsx            ✅
│   │   │   ├── MovieDetail.jsx     ✅
│   │   │   ├── Login.jsx           ✅
│   │   │   ├── Register.jsx        ✅
│   │   │   ├── Watchlist.jsx       ✅
│   │   │   └── Profile.jsx         ✅
│   │   ├── services/
│   │   │   └── api.js              ✅
│   │   ├── store/
│   │   │   ├── authStore.js        ✅
│   │   │   └── movieStore.js       ✅
│   │   ├── App.jsx                 ✅
│   │   ├── main.jsx                ✅
│   │   └── index.css               ✅
│   ├── .env                        ✅
│   ├── index.html                  ✅
│   └── vite.config.js              ✅
├── server/
│   ├── config/db.js                ✅
│   ├── controllers/
│   │   ├── authController.js       ✅
│   │   ├── movieController.js      ✅
│   │   ├── reviewController.js     ✅
│   │   └── watchlistController.js  ✅
│   ├── middleware/auth.js          ✅
│   ├── models/
│   │   ├── User.js                 ✅
│   │   ├── Review.js               ✅
│   │   └── Watchlist.js            ✅
│   ├── routes/
│   │   ├── auth.js                 ✅
│   │   ├── movies.js               ✅
│   │   ├── reviews.js              ✅
│   │   └── watchlist.js            ✅
│   ├── services/tmdbService.js     ✅
│   ├── .env                        ✅ (git'e gitmez)
│   ├── .env.example                ❌ (bir sonraki oturumda oluşturulacak)
│   └── index.js                    ✅
├── .gitignore                      ✅
└── README.md                       ❌ (bir sonraki oturumda oluşturulacak)
```

---

## Önemli Bilgiler

| Bilgi | Değer |
|-------|-------|
| MongoDB cluster | `cinematch.brcpzmp.mongodb.net` |
| MongoDB kullanıcı | `cinematch_user` |
| Backend port | `5000` |
| Frontend port | `5173` (Vite) |
| TMDB dil | `tr-TR` |
| Vote count filtresi | 1000+ oy |

---

## Referanslar

| Kaynak | Link |
|--------|------|
| TMDB API Docs | https://developer.themoviedb.org/docs |
| MongoDB Atlas | https://www.mongodb.com/atlas |
| Railway | https://railway.app |
| Vercel | https://vercel.com |
| JWT | https://jwt.io/introduction |
| Express 5 | https://expressjs.com/en/guide/migrating-5.html |
| Lucide Icons | https://lucide.dev |

---

*Son güncelleme: Oturum 4 sonu*

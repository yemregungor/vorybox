# Vorybox — Progress Log

> Bu dosya her oturum sonunda güncellenir.
> Amaç: Bağlamı korumak, neyin bittiğini ve sıradakini netleştirmek.

---

## Genel Durum

- **Proje adı:** Vorybox (eski adı: CineMatch)
- **Başlangıç tarihi:** 03.05.2026
- **Aktif branch:** master
- **Deploy durumu:** ✅ Canlıda
  - Frontend: https://vorybox.vercel.app
  - Backend: https://vorybox-production.up.railway.app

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

### Oturum 5 — Deploy
**Tarih:** 03.05.2026

#### Yapılanlar
- [x] `server/.env.example` oluşturuldu
- [x] `README.md` oluşturuldu
- [x] SEO meta tags eklendi (`client/index.html` — description, keywords, Open Graph)
- [x] GitHub repo adı `cinematch` → **vorybox** olarak güncellendi
- [x] Railway hesabı açıldı, backend deploy edildi
  - Root Directory: `server` olarak ayarlandı
  - Environment variables Railway'e eklendi (MONGODB_URI, JWT_SECRET, TMDB_API_KEY, TMDB_BASE_URL, CLIENT_URL, NODE_ENV)
  - Domain oluşturuldu: `vorybox-production.up.railway.app`
- [x] MongoDB Atlas Network Access güncellendi (0.0.0.0/0 — Railway için)
- [x] Vercel hesabı açıldı, frontend deploy edildi
  - Root Directory: `client` olarak ayarlandı
  - Framework: Vite seçildi
  - Domain: `vorybox.vercel.app`
- [x] `client/.env.production` oluşturuldu (VITE_API_URL production URL'iyle)
- [x] CORS sorunu çözüldü (Railway'de CLIENT_URL güncellendi)
- [x] Production testleri yapıldı ✓

#### Karşılaşılan Sorunlar
| Sorun | Çözüm |
|-------|-------|
| Railway ana klasörü deploy etmeye çalıştı | Root Directory `server` olarak ayarlandı |
| MongoDB IP whitelist hatası | Atlas'ta 0.0.0.0/0 eklendi |
| Vercel environment variable build'e girmiyordu | `client/.env.production` dosyası oluşturuldu |
| Vercel önbellek sorunu — eski build kullanılıyordu | Purge Cache yapıldı, önbellek kırıldı |
| CORS hatası — frontend backend'e erişemiyordu | Railway'de CLIENT_URL `https://vorybox.vercel.app` yapıldı |

---

## Sıradaki Oturum — Oturum 6

### Deploy Sonrası Yapılacaklar
- Tasarım & renk revizyonu (production'da gerçek cihazda görünce karar verilecek)
- Mobil uyumluluk iyileştirmeleri
- Mobil scrollbar gizleme
- Yönetmen/oyuncu araması
- Dizi desteği eklenmesi (TMDB `/tv` endpoint'leri — backend büyük değişiklik gerektirmiyor)
- Daha fazla özellik (beğeni sistemi genişletme, koleksiyonlar vb.)
- Mobil uygulama (React Native — backend aynen kullanılacak)

### Notlar
- İki terminal açık olmalı: `server/` → `npm run dev`, `client/` → `npm run dev`
- MongoDB şifresi ve TMDB API key `Docs/text.txt` dosyasında
- Express 5 kullanılıyor — bazı middleware farklılıkları olabilir
- Railway ücretsiz $5 kredi ile çalışıyor, aylık ~$0.50-2 harcıyor
- Vercel tamamen ücretsiz ve süresiz

---

## Proje Dosya Yapısı — Mevcut Durum

```
vorybox/                            ← GitHub repo adı güncellendi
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
│   ├── .env                        ✅ (localhost — git'e gitmez)
│   ├── .env.production             ✅ (production URL — git'e gider)
│   ├── index.html                  ✅ (SEO meta tags eklendi)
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
│   ├── .env.example                ✅
│   └── index.js                    ✅
├── .gitignore                      ✅
└── README.md                       ✅
```

---

## Önemli Bilgiler

| Bilgi | Değer |
|-------|-------|
| MongoDB cluster | `cinematch.brcpzmp.mongodb.net` |
| MongoDB kullanıcı | `cinematch_user` |
| Backend port (local) | `5000` |
| Backend URL (production) | `https://vorybox-production.up.railway.app` |
| Frontend URL (production) | `https://vorybox.vercel.app` |
| Frontend port (local) | `5173` (Vite) |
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

*Son güncelleme: Oturum 5 sonu*

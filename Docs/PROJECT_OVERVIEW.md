# CineMatch — Film Öneri Uygulaması

## Proje Hakkında

CineMatch, kullanıcıların film türü ve minimum puan seçerek kişiselleştirilmiş film önerileri aldığı, izleme listesi tuttuğu ve yorum yapabildiği full-stack bir web uygulamasıdır.

---

## Tech Stack

### Frontend
| Teknoloji | Versiyon | Amaç |
|-----------|----------|-------|
| React | 18+ | UI bileşenleri |
| Vite | 5+ | Build tool (webpack'ten çok daha hızlı) |
| React Router | 6+ | Sayfa yönlendirme (SPA) |
| Zustand | 4+ | Global state yönetimi |
| Axios | 1+ | HTTP istekleri |
| Tailwind CSS | 3+ | Utility-first CSS framework |

### Backend
| Teknoloji | Versiyon | Amaç |
|-----------|----------|-------|
| Node.js | 20+ | JavaScript runtime |
| Express | 4+ | Web framework |
| MongoDB | 7+ | NoSQL veritabanı |
| Mongoose | 8+ | MongoDB ODM (şema yönetimi) |
| JWT | - | Kullanıcı kimlik doğrulama |
| bcrypt | - | Şifre hashleme |
| dotenv | - | Ortam değişkenleri |
| cors | - | Cross-origin istekler |

### Harici Servisler
| Servis | Amaç | Ücret |
|--------|-------|-------|
| TMDB API | Film verisi, afiş, streaming platformları | Ücretsiz |
| MongoDB Atlas | Bulut veritabanı | Ücretsiz (512MB) |
| Vercel | Frontend hosting | Ücretsiz |
| Railway | Backend hosting | Ücretsiz (500 saat/ay) |

---

## Klasör Yapısı

```
cinematch/
├── client/                     # Frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/             # Görseller, ikonlar
│   │   ├── components/         # Tekrar kullanılabilir bileşenler
│   │   │   ├── ui/             # Buton, Input, Card gibi temel bileşenler
│   │   │   ├── MovieCard.jsx   # Film kartı bileşeni
│   │   │   ├── FilterBar.jsx   # Tür ve puan filtresi
│   │   │   ├── Navbar.jsx      # Üst navigasyon
│   │   │   └── StarRating.jsx  # Yıldız puanlama
│   │   ├── pages/              # Sayfa bileşenleri
│   │   │   ├── Home.jsx        # Ana sayfa (film önerileri)
│   │   │   ├── MovieDetail.jsx # Film detay sayfası
│   │   │   ├── Profile.jsx     # Kullanıcı profili
│   │   │   ├── Watchlist.jsx   # İzleme listesi
│   │   │   ├── Login.jsx       # Giriş sayfası
│   │   │   └── Register.jsx    # Kayıt sayfası
│   │   ├── store/              # Zustand store dosyaları
│   │   │   ├── authStore.js    # Kullanıcı oturumu
│   │   │   └── movieStore.js   # Film state
│   │   ├── services/           # API çağrıları
│   │   │   ├── api.js          # Axios instance
│   │   │   └── movieService.js # Film ile ilgili servis fonksiyonları
│   │   ├── hooks/              # Custom React hooks
│   │   ├── utils/              # Yardımcı fonksiyonlar
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                    # Frontend ortam değişkenleri
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                     # Backend (Node.js + Express)
│   ├── controllers/            # İş mantığı
│   │   ├── authController.js   # Kayıt, giriş
│   │   ├── movieController.js  # Film arama, öneriler
│   │   ├── reviewController.js # Yorum CRUD
│   │   └── watchlistController.js
│   ├── models/                 # Mongoose şemaları
│   │   ├── User.js
│   │   ├── Review.js
│   │   └── Watchlist.js
│   ├── routes/                 # Express route tanımları
│   │   ├── auth.js
│   │   ├── movies.js
│   │   ├── reviews.js
│   │   └── watchlist.js
│   ├── middleware/             # Ara katman fonksiyonları
│   │   ├── auth.js             # JWT doğrulama middleware
│   │   └── errorHandler.js     # Merkezi hata yönetimi
│   ├── services/
│   │   └── tmdbService.js      # TMDB API entegrasyonu
│   ├── config/
│   │   └── db.js               # MongoDB bağlantısı
│   ├── .env                    # Backend ortam değişkenleri (git'e eklenmez!)
│   ├── .env.example            # Örnek env dosyası (git'e eklenir)
│   └── index.js                # Express uygulama giriş noktası
│
├── .gitignore
└── README.md
```

---

## API Endpoint Listesi

### Auth
| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| POST | /api/auth/register | Yeni kullanıcı kaydı | — |
| POST | /api/auth/login | Giriş, JWT döner | — |
| GET | /api/auth/me | Oturum bilgisi | ✓ |

### Filmler
| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| GET | /api/movies/discover | Tür + puan filtresiyle öneriler | — |
| GET | /api/movies/search?q= | Film arama | — |
| GET | /api/movies/:tmdbId | Film detayı | — |
| GET | /api/movies/:tmdbId/providers | Streaming platformları | — |

### Yorumlar
| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| GET | /api/reviews/:tmdbId | Filme ait yorumlar | — |
| POST | /api/reviews/:tmdbId | Yorum ekle | ✓ |
| PUT | /api/reviews/:reviewId | Yorumu güncelle | ✓ |
| DELETE | /api/reviews/:reviewId | Yorumu sil | ✓ |

### Watchlist
| Method | Endpoint | Açıklama | Auth |
|--------|----------|----------|------|
| GET | /api/watchlist | Kullanıcının listesi | ✓ |
| POST | /api/watchlist | Listeye ekle | ✓ |
| PUT | /api/watchlist/:tmdbId | Durumu güncelle | ✓ |
| DELETE | /api/watchlist/:tmdbId | Listeden çıkar | ✓ |

---

## Önemli Kararlar ve Gerekçeler

### Neden TMDB film verisini local DB'ye kaydetmiyoruz?
Film bilgileri (isim, afiş, tür, oyuncu kadrosu) TMDB'de sürekli güncellenir. Yerel kopyasını tutmak veri tutarsızlığı yaratır ve MongoDB Atlas'ın ücretsiz 512MB limitini hızla doldurur. Çözüm: sadece `tmdbId` (sayısal ID) saklayıp her detay isteğinde TMDB'ye sorgu atmak.

### Neden Zustand, Redux değil?
Redux güçlüdür ama bu projenin ihtiyaç duyduğundan çok daha fazla boilerplate (tekrar eden kod) gerektirir. Zustand aynı işi ~10 satır kodla yapar.

### Neden JWT, Session değil?
Session'lar sunucu tarafında state tutar, bu da ölçeklendirmeyi zorlaştırır. JWT token'lar stateless'tır — sunucu hiçbir şey hatırlamak zorunda kalmaz, token her istekte gelir ve doğrulanır.

---

## Environment Variables

### server/.env (asla git'e eklenmez)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=gizli_anahtar_buraya
TMDB_API_KEY=tmdb_api_anahtarı
TMDB_BASE_URL=https://api.themoviedb.org/3
```

### client/.env
```
VITE_API_URL=http://localhost:5000/api
```

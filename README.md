\# 🎬 Vorybox



Film türü ve minimum puan seçerek kişiselleştirilmiş film önerileri al, izleme listesi tut, yorum yap.



\*\*Tech Stack:\*\* React + Vite · Node.js + Express · MongoDB Atlas · TMDB API



\---



\## Kurulum



\### Gereksinimler

\- Node.js 20+

\- MongoDB Atlas hesabı

\- TMDB API key (ücretsiz → https://www.themoviedb.org/settings/api)



\### Backend

```bash

cd server

npm install

cp .env.example .env   # .env dosyasını doldur

npm run dev

```



\### Frontend

```bash

cd client

npm install

npm run dev

```



\---



\## Ortam Değişkenleri



`server/.env.example` dosyasına bak.



\---



\## Özellikler



\- 🔍 Film arama ve tür/puan filtresi

\- 🎯 Kişiselleştirilmiş öneriler (izleme geçmişine göre)

\- 📋 İzleme listesi (İzlenecek / İzleniyor / İzlendi)

\- ⭐ Yorum ve puanlama sistemi

\- 👍 Yorum beğeni sistemi

\- 🎞️ Fragman izleme (YouTube)

\- 📺 Streaming platform bilgisi (Netflix, Disney+ vb.)


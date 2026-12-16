# 🎬 Vorybox

**A full-stack movie discovery app:** filter films by genre and minimum rating, get recommendations based on what you've watched, keep a watchlist and share reviews.

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?logo=tailwindcss&logoColor=38BDF8)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)

> The user interface is in Turkish.

---

## Features

- **Discover:** browse movies by genre and minimum TMDB rating, see this week's trending titles and search by name
- **Personal recommendations:** the server counts the genres of the films you marked as watched and suggests highly rated films from your favourite genre, leaving out the ones you've already seen
- **Watchlist with status:** *Plan to watch / Watching / Watched*
- **Reviews:** 1–10 rating with a comment (one review per user per film) and likes on other users' reviews
- **Movie details:** director and cast, YouTube trailer, similar films and streaming providers (Netflix, Disney+ …)
- **Accounts:** register / log in with JWT; passwords hashed with bcrypt; protected pages on the client

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router 7, Zustand (state), Axios, Tailwind CSS 4, lucide-react |
| Backend | Node.js, Express 5, Mongoose, JSON Web Token, bcryptjs |
| Data | MongoDB Atlas (users, reviews, watchlist) · TMDB API (all movie data) |

## Architecture

```
client/ (React SPA)  ──HTTP + JWT──►  server/ (Express REST API)  ──►  MongoDB Atlas
                                              │
                                              └──►  TMDB API (movies, credits, videos, providers)
```

```
server/
├── index.js            # Express app, CORS, route registration
├── config/db.js        # MongoDB connection
├── models/             # User, Review, Watchlist (Mongoose schemas)
├── controllers/        # auth, movie (incl. recommendations), review, watchlist
├── routes/             # REST endpoints
├── middleware/auth.js  # JWT verification
└── services/tmdbService.js
client/src/
├── pages/              # Home, MovieDetail, Watchlist, Profile, Login, Register
├── components/         # Navbar
├── store/              # authStore, movieStore (Zustand)
└── services/api.js     # Axios instance, attaches the token to every request
```

### Design decisions

- **Movie data is not copied into the database.** Only the TMDB id is stored with reviews and watchlist items; details are fetched from TMDB when needed. The data stays current and the free 512 MB Atlas tier stays small.
- **Zustand instead of Redux:** the app needs two small global stores; Zustand does that with far less boilerplate.
- **Stateless JWT authentication:** the server keeps no sessions, so the API can be scaled or redeployed freely.
- **Unique index on (user, movie)** in the review collection, so a user can review a film only once.

## API

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/auth/register` · `/api/auth/login` | | Create an account / log in (returns a JWT) |
| GET | `/api/auth/me` | ✓ | Current user |
| GET | `/api/movies/genres` · `/trending` · `/discover` · `/search` | | Movie lists from TMDB |
| GET | `/api/movies/recommendations` | ✓ | Personal recommendations |
| GET | `/api/movies/:tmdbId` · `/:tmdbId/similar` · `/:tmdbId/providers` | | Movie details |
| GET / POST | `/api/reviews/:tmdbId` | POST ✓ | Reviews of a movie / add a review |
| PUT / DELETE | `/api/reviews/:reviewId` | ✓ | Edit / delete your review |
| POST | `/api/reviews/:reviewId/like` | ✓ | Like or unlike a review |
| GET | `/api/reviews/user/me` | ✓ | Your reviews |
| GET / POST | `/api/watchlist` | ✓ | Your watchlist / add a movie |
| PUT / DELETE | `/api/watchlist/:tmdbId` | ✓ | Change status / remove |

## Running locally

**Requirements:** Node.js 20+, a MongoDB Atlas cluster (the free tier is enough) and a free [TMDB API key](https://www.themoviedb.org/settings/api).

```bash
# Backend
cd server
npm install
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET and TMDB_API_KEY
npm run dev               # http://localhost:5000

# Frontend (second terminal)
cd client
npm install
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm run dev               # http://localhost:5173
```

## Development process

Built in iterative sessions: stack and data-model decisions first, then the backend and authentication, the TMDB integration and finally the client pages. AI assistance was used for parts of the code and for debugging; the product idea, data model and feature decisions are my own.

## Author

**Yunus Emre Güngör** · [GitHub](https://github.com/yemregungor)

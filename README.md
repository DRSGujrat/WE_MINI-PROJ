# Stock Portfolio MERN App

## Overview
A clean, responsive MERN application for managing a simulated stock portfolio.

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB
- Auth: JWT-based login/signup
- Features: buy/sell flows, holdings summary, transaction history, simulated price updates

## Folder Structure

- `backend/`
  - `server.js` - Express entrypoint
  - `config/db.js` - MongoDB connection
  - `controllers/` - route logic for auth, portfolio, stocks
  - `middleware/` - auth and error handling
  - `models/` - MongoDB schemas
  - `routes/` - API route definitions
  - `utils/` - price simulator logic
  - `data/stocks.js` - seeded stock list

- `frontend/`
  - `vite.config.js` - Vite configuration
  - `src/` - React application source
    - `context/` - app state providers
    - `api/` - HTTP helpers
    - `pages/` - auth and dashboard pages
    - `styles/` - app styling

## Run Locally

1. Start MongoDB locally or set `MONGO_URI`.
2. Backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`
3. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

## Demo Credentials

A demo user is seeded automatically when the backend starts.

- Email: `demo@portfolio.com`
- Password: `Demo1234`

## Notes

- The backend seeds stock data on first request.
- Price refresh endpoint is proxied to `/api/stocks/refresh`.
- The frontend uses Context API for auth and portfolio state.

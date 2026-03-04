# Smart Crop Advisory System — Complete Documentation

A clear and comprehensive overview of the project's objective, architecture, technology stack, workflows, and functionality.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [System Architecture](#2-system-architecture)
3. [Technology Stack](#3-technology-stack)
4. [Complete Workflow](#4-complete-workflow)
5. [Functionality & Features](#5-functionality--features)
6. [Project Structure](#6-project-structure)
7. [Configuration](#7-configuration)

---

## 1. Project Overview

### Objective

The **Smart Crop Advisory System** is an AI-powered agricultural decision support platform designed for Indian farmers. It helps farmers make informed decisions about crops, soil, weather, pests, and market prices using machine learning and generative AI.

### Intended Use

- **Primary users:** Indian farmers and agricultural stakeholders
- **Use cases:** Crop selection, soil health analysis, disease detection, weather-based planning, market price tracking, and climate risk alerts
- **Deployment:** Web application (desktop and mobile browsers)

### Key Goals

| Goal | Description |
|-----|-------------|
| **Decision support** | Provide data-driven crop recommendations based on soil, weather, and market conditions |
| **Disease detection** | Identify plant diseases from images and suggest remedies |
| **Risk awareness** | Alert farmers about adverse weather and climate conditions |
| **Accessibility** | Support 7 Indian languages (English, Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati) |
| **Simplicity** | One-click startup, intuitive UI, minimal technical setup |

---

## 2. System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (React + Vite)                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐            │
│  │ Landing  │ │ Login/   │ │Dashboard │ │ Feature  │ │  Alert   │            │
│  │  About   │ │ Register │ │  Cards   │ │  Pages   │ │  Banner  │            │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘            │
│       │              │              │              │              │           │
│       └──────────────┴──────────────┴──────────────┴──────────────┘           │
│                                    │                                          │
│                          axios (HTTP) + i18next (i18n)                        │
└─────────────────────────────────────┬───────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              BACKEND (FastAPI)                               │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐ │
│  │   Auth     │ │  Disease   │ │   Soil     │ │   Crop     │ │  Weather   │ │
│  │  Routes    │ │  Detection │ │  Analysis  │ │ Recommend  │ │  Market    │ │
│  └─────┬──────┘ └─────┬──────┘ └─────┬──────┘ └─────┬──────┘ └─────┬──────┘ │
│        │              │              │              │              │        │
│        └──────────────┴──────────────┴──────────────┴──────────────┘        │
│                                    │                                          │
│  ┌─────────────────────────────────▼─────────────────────────────────────┐   │
│  │                         SERVICES LAYER                                │   │
│  │  OTP │ Email │ Gemini │ Disease ML │ Soil │ Crop │ Weather │ Climate  │   │
│  └─────────────────────────────────┬─────────────────────────────────────┘   │
│                                    │                                          │
│  ┌─────────────────────────────────▼─────────────────────────────────────┐   │
│  │                         DATA LAYER                                     │   │
│  │  SQLAlchemy ORM │ SQLite/PostgreSQL │ crops.json │ india_states_cities  │   │
│  └───────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL SERVICES                                   │
│  Gemini AI │ Open-Meteo │ data.gov.in │ SendGrid/SMTP │ Twilio (SMS)        │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Request Flow

1. **User** interacts with the React frontend (browser).
2. **Frontend** sends HTTP requests to the FastAPI backend via axios.
3. **Backend routes** receive requests, validate input (Pydantic), and delegate to services.
4. **Services** perform business logic, call external APIs, run ML models, and access the database.
5. **Response** flows back: services → routes → frontend → user.

### Authentication Model

- **Method:** OTP-based (email or SMS)
- **Session:** User object stored in `localStorage` (no JWT in current flow)
- **Protected routes:** Redirect to `/login` if user is not in `localStorage`

---

## 3. Technology Stack

### Backend

| Component | Technology | Version / Notes |
|-----------|------------|-----------------|
| **Runtime** | Python | 3.8+ |
| **Framework** | FastAPI | 0.115 |
| **Server** | Uvicorn | 0.32 |
| **ORM** | SQLAlchemy | 2.0 |
| **Validation** | Pydantic, pydantic-settings | 2.9 |
| **AI / LLM** | Google Gemini (google-genai) | 2.5 Flash |
| **ML (Disease)** | PyTorch, torchvision | 2.2, 0.17 |
| **Image** | Pillow, NumPy | — |
| **HTTP** | requests | 2.32 |
| **Email** | SendGrid (optional), SMTP (built-in) | — |
| **SMS** | Twilio (optional) | — |

### Frontend

| Component | Technology | Version / Notes |
|-----------|------------|-----------------|
| **Framework** | React | 18.3 |
| **Build** | Vite | 6.0 |
| **Router** | react-router-dom | 6.28 |
| **HTTP** | axios | 1.7 |
| **i18n** | i18next, react-i18next | 25.8, 16.5 |
| **UI / UX** | framer-motion, react-icons | 11.15, 5.4 |
| **Markdown** | react-markdown | 10.1 |
| **File upload** | react-dropzone | 14.3 |
| **Charts** | chart.js, react-chartjs-2 | 4.4, 5.3 |

### Database

| Environment | Database | Notes |
|-------------|----------|-------|
| **Development** | SQLite | `crop_advisory.db` |
| **Production** | PostgreSQL | Via `DATABASE_URL` |

### External APIs

| Service | Purpose |
|---------|---------|
| **Google Gemini** | AI advisories (disease, soil, crop, climate) |
| **Open-Meteo** | Weather (geocoding, current, forecast) — no API key required |
| **data.gov.in** | Live mandi prices (optional) |
| **SendGrid / SMTP** | Email (OTP, alerts) |
| **Twilio** | SMS OTP (optional) |

---

## 4. Complete Workflow

### 4.1 User Registration & Login

```
User → Register (name, email, phone, location, language)
    → POST /api/auth/register
    → User stored in DB
    → Redirect to Login

User → Login (email or phone)
    → POST /api/auth/login/request-otp
    → OTP generated, stored (10 min), sent via email/SMS
    → User enters OTP
    → POST /api/auth/login/verify-otp
    → User returned → stored in localStorage
    → Redirect to Dashboard
```

### 4.2 Disease Detection

```
User uploads plant image
    → POST /api/disease/detect (multipart)
    → MobileNetV2 inference (38 PlantVillage classes)
    → Crop + disease + confidence
    → Gemini generates advisory in user language
    → Optional: email alert if diseased
    → Response: disease, confidence, advisory, all predictions
```

### 4.3 Soil Analysis

```
User provides NPK, pH (or selects soil type / uploads image)
    → POST /api/soil/analyze (or /detect-from-image, /select-type)
    → Rule-based soil health + fertilizer logic
    → Gemini explains recommendations
    → History saved in DB
    → Response: soil health, fertilizer advice, history
```

### 4.4 Crop Recommendation

```
User submits: soil type, location, season (optional soil analysis)
    → POST /api/crop/recommend
    → Load crops from crops.json
    → Filter by soil, location, season, temperature
    → Fetch weather forecast + market data
    → Exclude crops with very negative market trend
    → Gemini explains recommendations
    → Response: recommended crops, explanation, context
```

### 4.5 Weather & Climate Alerts

```
User opens Weather page or triggers sync
    → POST /api/weather/sync-alerts
    → Open-Meteo: current + 5-day forecast
    → Climate service checks thresholds (rain, wind, temp)
    → For each risk: Gemini advisory, DB alert, optional email
    → Deduplication: same alert type within 24h skipped
    → Response: alerts, weather data
```

### 4.6 Market Prices

```
User selects state, city (or uses location)
    → POST /api/market/season-prices
    → Season from current month (Kharif/Rabi/Summer)
    → Season crops from crops.json + state
    → Prices from data.gov.in or fallback
    → Response: crops with prices, trends, change %
```

---

## 5. Functionality & Features

### Feature Matrix

| # | Feature | Description | API / Route |
|---|---------|-------------|-------------|
| 1 | **Landing** | Hero, Login, Register, About | `/` |
| 2 | **Authentication** | Email/SMS OTP, Registration | `/api/auth/*` |
| 3 | **About** | Purpose, tech, support | `/about` |
| 4 | **Dashboard** | Feature cards, active alerts | `/dashboard` |
| 5 | **Soil Analysis** | NPK, pH, fertilizer, history | `/api/soil/*` |
| 6 | **Crop Recommendation** | Multi-factor crop suggestions | `/api/crop/*` |
| 7 | **Weather** | Current, forecast, alerts | `/api/weather/*` |
| 8 | **Market Prices** | Mandi prices, trends | `/api/market/*` |
| 9 | **Disease Detection** | Image → disease + advisory | `/api/disease/*` |
| 10 | **Soil Type Detection** | Manual or image-based | `/api/soil/*` |
| 11 | **Multilingual** | 7 Indian languages | i18next |
| 12 | **Climate Alerts** | Weather-based alerts + email | `/api/weather/sync-alerts` |

### API Endpoints Summary

| Module | Endpoints |
|--------|-----------|
| **Auth** | `POST /register`, `POST /login/request-otp`, `POST /login/verify-otp`, `PUT /user/{id}`, `GET /user/{id}` |
| **Disease** | `POST /detect` |
| **Soil** | `GET /types`, `POST /detect-from-image`, `POST /select-type`, `POST /analyze`, `GET /history/{user_id}` |
| **Crop** | `POST /recommend`, `GET /all`, `GET /search` |
| **Weather** | `POST /current`, `POST /forecast`, `POST /check-alerts`, `POST /sync-alerts`, `POST /demo/trigger-alert`, `GET /alerts/user/{id}`, `PUT /alerts/{id}/read` |
| **Market** | `POST /season-prices`, `GET /season`, `GET /prices/{crop}`, `GET /states`, `GET /cities/{state}` |

### Data Models

| Model | Table | Purpose |
|-------|-------|---------|
| `User` | `users` | Farmers: name, email, phone, location, language |
| `Alert` | `alerts` | Climate/weather alerts, read status |
| `MarketPrice` | `market_prices` | Crop prices by state/market |
| `SoilAnalysisHistory` | `soil_analysis_history` | NPK, pH, soil type, fertilizer advice |
| `CropHistory` | `crop_history` | User crop records |
| `CurrentCrop` | `current_crops` | Active crops per user |

---

## 6. Project Structure

```
SIH evaluation222 - Copy/
├── backend/                      # FastAPI backend
│   ├── app.py                    # Main app, CORS, route registration
│   ├── config.py                 # Pydantic settings (env vars)
│   ├── database.py               # SQLAlchemy engine, session
│   ├── init_database.py          # DB initialization
│   ├── requirements.txt         # Python dependencies
│   ├── data/
│   │   ├── crops.json            # Crop metadata (soil, seasons, states)
│   │   └── india_states_cities.json
│   ├── ml_models/
│   │   └── plant_disease/        # MobileNetV2, 38 classes
│   ├── models/                   # SQLAlchemy models
│   ├── routes/                   # API route modules
│   │   ├── auth.py
│   │   ├── disease_detection.py
│   │   ├── soil_analysis.py
│   │   ├── crop_recommendation.py
│   │   ├── weather.py
│   │   └── market_prices.py
│   └── services/                 # Business logic
│       ├── gemini_service.py     # AI advisories
│       ├── disease_detection.py  # ML inference
│       ├── soil_detection.py
│       ├── crop_recommendation.py
│       ├── weather_service.py
│       ├── climate_alert.py
│       ├── market_price_service.py
│       ├── otp_service.py
│       └── email_service.py
├── frontend/                     # React + Vite SPA
│   ├── src/
│   │   ├── App.jsx               # Router, auth, protected routes
│   │   ├── main.jsx              # Entry, axios baseURL
│   │   ├── i18n/                 # i18next config
│   │   ├── locales/              # en, hi, ta, te, bn, mr, gu
│   │   ├── components/           # AppLayout, AlertBanner, AdvisoryMarkdown, TextToSpeech
│   │   └── pages/                # Landing, Login, Register, Dashboard, feature pages
│   ├── package.json
│   └── vite.config.js
├── .env / .env.example
├── start.bat / stop.bat          # Windows startup scripts
├── README.md
└── DOCUMENTATION.md              # This file
```

---

## 7. Configuration

### Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `DATABASE_URL` | No | SQLite default; use PostgreSQL for production |
| `GEMINI_API_KEY` | **Yes** | AI advisory generation |
| `OPENWEATHER_API_KEY` | No | Open-Meteo used by default (no key needed) |
| `SENDGRID_API_KEY` | No | SendGrid email (OTP, alerts) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | No | SMTP fallback for email |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER` | No | SMS OTP |
| `DATA_GOV_IN_API_KEY` | No | Live market prices from data.gov.in |
| `FROM_EMAIL` | No | Sender email address |
| `FRONTEND_URL`, `BACKEND_URL` | No | CORS and links |

### Startup

- **One-click:** Run `start.bat` (Windows) or `start.ps1` (PowerShell)
- **Manual:** Backend: `cd backend && python app.py` | Frontend: `cd frontend && npm run dev`
- **URLs:** App `http://localhost:5173` | API Docs `http://localhost:8000/docs`

---

## Summary

The Smart Crop Advisory System is a full-stack web application that combines **React** (frontend), **FastAPI** (backend), **SQLAlchemy** (data), **Gemini** (AI), and **PyTorch** (disease ML) to deliver agricultural decision support. It follows a clear layered architecture: routes → services → data/external APIs. The system is designed for Indian farmers with multilingual support, OTP authentication, and modular features that can be extended or deployed independently.

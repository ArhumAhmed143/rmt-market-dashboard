# Revive Medical Technologies (RMT) — Medical Device Market Intelligence Dashboard
## Phase 1 & Phase 2: Full-Stack Market Intelligence & Regulatory Platform

[![Node.js](https://img.shields.io/badge/Node.js-v20+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-v18-blue.svg)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-v4.21-black.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-v7.0-brightgreen.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v3.4-38bdf8.svg)](https://tailwindcss.com/)
[![i18n](https://img.shields.io/badge/Language-English%20%7C%20Urdu%20(RTL)-orange.svg)](https://www.i18next.com/)

---

## 1. Executive Summary & Value Proposition

Revive Medical Technologies (RMT) is a dual-headquartered (Houston, TX, USA & Lahore, Punjab, Pakistan) medical device engineering, contract manufacturing, and regulatory advisory firm holding ISO 13485:2016 certification.

This dashboard provides an authoritative, bilingual (English & authentic Urdu RTL), interactive intelligence platform capturing Pakistan's medical device landscape, import trends, supplier concentration, and DRAP (*Drug Regulatory Authority of Pakistan*) compliance pathways.

### Commercial Value:
1. **International OEMs (USA, Europe, Japan, China, Middle East):** Highlights Pakistan's **$700M** domestic market and **>90%** import dependence, fast-track registration via **Rule 67 reference country exemptions**, and turnkey **Authorized Representative** licensing.
2. **Local Healthcare Institutions & Regulators:** Identifies supply deficits across 6 critical clinical verticals, promoting technology transfer and domestic production.

---

## 2. Architecture & Monorepo Structure

```
rmt-market-dashboard/
├── data.json                      # Phase 1 validated baseline dataset
├── README.md                      # Comprehensive technical & statutory documentation
├── docker-compose.yml             # Single-command orchestration (Mongo + Node + Nginx)
├── package.json                   # Root monorepo workspace scripts
│
├── backend/                       # Node.js + Express.js API
│   ├── .env.example               # Backend environment variables template
│   ├── Dockerfile                 # Production server container image
│   ├── package.json
│   ├── seed.js                    # MongoDB seeder script (reads data.json)
│   ├── test_api.js                # Automated E2E API test suite
│   └── src/
│       ├── index.js               # Express application entry point
│       ├── config/db.js           # Resilient MongoDB connector (with fallback mode)
│       ├── models/                # Mongoose schemas (MarketData, Regulatory, Inquiry, Translation)
│       ├── services/dataService.js# Hybrid service: MongoDB with automatic data.json fallback
│       ├── services/emailService.js# Brevo Transactional Email Service (Admin & Auto-reply)
│       ├── controllers/           # Market, Regulatory, and Inquiry controllers
│       ├── middleware/            # Rate limiting and global error handling
│       └── routes/                # Express API router definitions
│
└── frontend/                      # React 18 + Vite Frontend
    ├── .env.example               # Frontend environment variables template
    ├── Dockerfile                 # Multi-stage build with Nginx
    ├── nginx.conf                 # Nginx SPA router and proxy config
    ├── package.json
    ├── vite.config.js             # Vite config with dev proxy to port 5000
    ├── tailwind.config.js         # Theme styling with Medical Blue & Urdu typography
    ├── vercel.json                # Vercel SPA routing rules
    ├── index.html                 # Embedded Inter & Google Font 'Noto Nastaliq Urdu'
    └── src/
        ├── App.jsx                # Router & main application shell
        ├── main.jsx               # React entry point
        ├── index.css              # Custom font classes, RTL rules & utilities
        ├── i18n.js                # react-i18next setup with dynamic dir="rtl" toggle
        ├── api/client.js          # Axios API client wrapper
        ├── locales/               # Bilingual dictionaries: en.json and authentic ur.json
        ├── components/
        │   ├── layout/            # Navbar, Footer, LanguageToggle
        │   ├── dashboard/         # MarketOverviewCard
        │   ├── charts/            # CategoryPieChart (Donut), SupplierBarChart (Recharts)
        │   ├── regulatory/        # RegulatoryTable, FeeCalculator, TimelineTracker
        │   └── inquiry/           # InquiryForm (corporate intake with SLA)
        └── pages/
            ├── DashboardPage.jsx  # / - Macro KPIs & overview
            ├── ImportsPage.jsx    # /imports - 6 healthcare verticals & drilldown
            ├── SuppliersPage.jsx  # /suppliers - Global supply footprint & China share
            ├── RegulatoryPage.jsx # /regulatory - DRAP classes, Rule 67 table & fees
            ├── InquiryPage.jsx    # /inquiry - Corporate consultation request
            └── AdminPage.jsx      # /admin - Password-protected inquiry management
```

---

## 3. Quick Start & Local Setup

### Prerequisites
- Node.js (v18 or v20+)
- npm (v9+)
- *(Optional)* MongoDB locally or MongoDB Atlas connection string (The server includes a zero-config fallback mode that automatically reads `data.json` if MongoDB is not running).

### Option A: Standard Local Development

1. **Install all dependencies:**
   ```bash
   # From the project root
   npm run install:all
   ```

2. **Configure Environment Variables:**
   ```bash
   # Backend:
   cp backend/.env.example backend/.env

   # Frontend:
   cp frontend/.env.example frontend/.env
   ```

3. **(Optional) Seed MongoDB:**
   If you have a local or Atlas MongoDB instance running:
   ```bash
   npm run seed
   ```

4. **Launch the Application:**
   Open two terminal windows:
   ```bash
   # Terminal 1: Start Express API (Port 5000)
   npm run backend:dev

   # Terminal 2: Start React Vite Frontend (Port 5173)
   npm run frontend:dev
   ```

5. **Open in Browser:**
   - **Frontend:** [http://localhost:5173](http://localhost:5173)
   - **API Health:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

### Option B: Docker Compose (Single Command)

To spin up MongoDB, the API Server, and the Nginx-served Client in containers:

```bash
docker-compose up --build
```
- Access the Frontend at `http://localhost:5173`
- Access the Backend API at `http://localhost:5000`

---

## 4. API Endpoints Documentation

All responses are formatted in strict JSON.

| Method | Endpoint | Description | Auth / Headers |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Service uptime and MongoDB connection state | Public |
| `GET` | `/api/market/overview` | Macro KPIs ($700M market, growth, dependency) | Public |
| `GET` | `/api/market/categories` | 6 clinical verticals with share % and CIF figures | Public |
| `GET` | `/api/market/suppliers` | Top 5 supplier countries and market shares | Public |
| `GET` | `/api/regulatory/drap` | DRAP risk classes, validity, fees, PSW dates | Public |
| `GET` | `/api/regulatory/reference-countries` | 17 Rule 67 recognized reference jurisdictions | Public |
| `POST` | `/api/inquiries` | Submit corporate inquiry (rate limited: 15/15m) | Public (JSON body) |
| `GET` | `/api/inquiries` | Admin: view all recorded inquiries | `x-admin-passcode: rmtadmin2026` |

### Sample Inquiry Submission:
```json
POST /api/inquiries
Content-Type: application/json

{
  "name": "David Sterling",
  "email": "david.sterling@medtech-innovations.com",
  "company": "MedTech Innovations Inc",
  "country": "United States",
  "interest": "regulatory_advisory",
  "requirement": "Seeking DRAP Class C registration and Authorized Representative services for cardiovascular catheters."
}
```

---

## 5. Multi-Language & RTL Architecture

- **Supported Languages:** English (`en`, LTR) and authentic Urdu (`ur`, RTL).
- **Dynamic RTL Engine:** Toggling to Urdu automatically sets `document.documentElement.dir = 'rtl'`, adjusts Tailwind layouts, and switches typography to Google Font **Noto Nastaliq Urdu**.
- **Authentic Medical Phrasing:** Uses standard regulatory and medical terms (e.g. `طبی آلات کا مارکیٹ انٹیلیجنس ڈیش بورڈ`, `ڈریپ ریگولیٹری فریم ورک`). Numbers remain in clear Arabic numerals (`700M`, `40.7%`).
- **Persistence:** User selection is persisted in `localStorage('rmt_lang')`.

---

## 6. Admin Portal & Lead Management

Access the protected portal at `/admin`:
- **Default Passcode:** `rmtadmin2026` (configurable via `ADMIN_PASSCODE` in `server/.env`).
- **Features:** Real-time search across leads, status tracking, and one-click export to **CSV** or **JSON**.

---

## 7. Production Cloud Deployment

### A. Database (MongoDB Atlas)
1. Create a free M0 cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0`).
3. Copy the connection string: `mongodb+srv://<user>:<password>@cluster.mongodb.net/rmt_market_intelligence`.

### B. Backend API (Render / Railway)
1. Push this repository to GitHub.
2. Create a new **Web Service** on Render or Railway, pointing to the root repository with root directory `./server`.
3. Build Command: `npm install`
4. Start Command: `node src/index.js`
5. Environment Variables:
   - `PORT`: `5000`
   - `MONGODB_URI`: `<Your MongoDB Atlas URI>`
   - `CLIENT_URL`: `https://your-app.vercel.app`
   - `ADMIN_PASSCODE`: `your_secure_password`
   - `NODE_ENV`: `production`

### C. Frontend (Vercel)
1. In Vercel, import the GitHub repository and select the `./client` directory as the project root.
2. Framework Preset: **Vite**.
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Environment Variables:
   - `VITE_API_BASE_URL`: `https://your-api-service.onrender.com/api`
6. Click **Deploy**. Vercel will automatically apply `client/vercel.json` for SPA routing.

---

## 8. Verification & Test Suite

An automated end-to-end verification script is included in `server/test_api.js`.

Run the test suite:
```bash
node server/test_api.js
```

All 19 test checks covering data accuracy, API responses, rate limiting, and admin authentication run automatically with zero external test runners required.
#   r m t - m a r k e t - d a s h b o a r d  
 
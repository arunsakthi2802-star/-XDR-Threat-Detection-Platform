# Extended Detection and Response (XDR) Threat Detection Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.19-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.3-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.7-010101?style=for-the-badge&logo=socket.io)](https://socket.io/)
[![Vercel](https://img.shields.io/badge/Vercel-Optimized-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)
[![MITRE ATT&CK](https://img.shields.io/badge/MITRE-ATT%26CK_v14-red?style=for-the-badge)](https://attack.mitre.org/)

> **Enterprise-Grade Extended Detection and Response (XDR) & Security Operations Center (SOC) Platform** built with **Next.js**, **React**, **TailwindCSS Glassmorphism UI**, **Express.js**, **MongoDB**, **Socket.IO**, **BullMQ/Redis**, and **AI Security Copilot**. Designed to ingest, normalize, analyze, and contain threats in real-time across Windows EVTX, Syslog, Fortinet FW, Palo Alto, Apache/Nginx, SSH, and AWS CloudTrail telemetry.

---

## 📋 Table of Contents

- [Executive Overview](#-executive-overview)
- [✨ Core SOC Modules & Features](#-core-soc-modules--features)
- [🏗️ System Architecture](#️-system-architecture)
- [🛠️ Technology Stack](#️-technology-stack)
- [🚀 Vercel Deployment Guide (Frontend)](#-vercel-deployment-guide-frontend)
- [⚡ Backend & Database Deployment](#-backend--database-deployment)
- [💻 Local Quickstart & Setup](#-local-quickstart--setup)
- [🔐 Environment Variables](#-environment-variables)
- [📡 REST API Reference](#-rest-api-reference)
- [📁 Project Directory Structure](#-project-directory-structure)
- [👤 Author & License](#-author--license)

---

## 🛡️ Executive Overview

Modern enterprise environments face sophisticated cyber threats including LSASS credential dumping (Mimikatz), ransomware pre-encryption behavior (volume shadow copy deletion via VSSAdmin), command & control (C2) beaconing, and automated SSH brute force attacks. 

The **Extended Detection and Response (XDR) Threat Detection Platform** provides a centralized, ultra-responsive SOC dashboard that bridges endpoint telemetry, network firewalls, identity logs, and threat intelligence feeds. It correlates multi-source logs using the **Open Cybersecurity Schema Framework (OCSF)** schema and evaluates them against **Sigma** and **YARA** detection rules to provide instant automated containment and analyst investigation capabilities.

---

## ✨ Core SOC Modules & Features

| Module | Description | Technical Implementation |
| :--- | :--- | :--- |
| **1. Executive SOC Dashboard** | Real-time security posture score, active critical alerts, endpoint health counters, threat geographical heatmap, and timeline volume trends. | Next.js App Router, Recharts, Framer Motion, Cyber-Dark Glassmorphism UI. |
| **2. Log Ingestion & Normalization** | Ingests EVTX, Syslog, Firewall, and CloudTrail logs; converts raw strings into structured **OCSF JSON** format. | Node.js Stream Parser, OCSF Standard Mapping, Mongoose Indexing. |
| **3. Sigma & YARA Detection Engine** | Pattern matching for LSASS dumping (`OpenProcess 0x1010`), VSSAdmin shadow deletion, encoded PowerShell, and port scans. | Regex Rule Engine, Behavioral Signatures, High-performance filter loops. |
| **4. Threat Intelligence Feed** | Enriches IOCs (IPs, hashes, domains) with reputation scores and threat categories from **VirusTotal**, **AbuseIPDB**, and **AlienVault OTX**. | Axios Parallel Requests, Caching, Scoring Algorithm. |
| **5. Realtime WebSockets Stream** | Live alert streaming, real-time log ingestion terminal, audio alert triggers, and SOC analyst status syncing. | Socket.IO Server/Client, Event Emitters, Client Web Audio API. |
| **6. Incident Response & Playbooks** | Incident case builder with automated one-click host isolation, IP firewall blocking, and credential revocation playbooks. | Incident State Machine, EDR Mock Containment Hooks. |
| **7. SOC Graph Investigation** | Visual interactive node graph connecting attacker IPs, firewalls, target hosts, processes, and malware hashes. | Canvas / SVG Topology Rendering, Node Inspection Sidepanel. |
| **8. AI Security Copilot Assistant** | Natural language security assistant that explains alerts, provides MITRE ATT&CK mappings, and suggests remediation commands. | AI Contextual Prompting, Cyber Knowledge Base Query Parser. |
| **9. MITRE ATT&CK Matrix Heatmap** | Interactive grid mapping techniques across Initial Access, Execution, Persistence, Credential Access, and Impact. | Dynamic Matrix Renderer, Technique ID Filtering (`T1003.001`, `T1490`, `T1059`). |
| **10. Threat Hunting Console** | Run custom YARA/Sigma hunting rules across ingested telemetry to uncover hidden lateral movement or persistent backdoors. | Query Execution Engine, Filtered Results Grid. |
| **11. Multi-Format Report Generator** | Generates publication-ready PDF executive summaries, Excel threat logs, and CSV security reports. | PDFKit, ExcelJS, json2csv streaming generators. |
| **12. User Management & RBAC** | Role-Based Access Control enforcing permissions for Admins, SOC Managers, Analysts, and Read-Only Auditors. | Express RBAC Middleware, JWT Bearer Token validation. |
| **13. Immutable Audit Log Trail** | Tracks every analyst action (host isolation, rule modification, user creation, report generation) with IP & user agent stamps. | Immutable MongoDB Audit Schema, Audit Controller. |
| **14. Asset & Inventory Manager** | Centralized device registry tracking IP, MAC, OS, owner, risk score, software inventory, and online/compromised state. | Dynamic Asset Registry, Host Containment Sync. |

---

## 🏗️ System Architecture

```text
                               ┌──────────────────────────────────────────────┐
                               │            LOG TELEMETRY SOURCES             │
                               │  Windows EVTX | Fortinet | Syslog | Cloud    │
                               └──────────────────────┬───────────────────────┘
                                                      │
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │        LOG INGEST & NORMALIZATION            │
                               │         (OCSF Schema Standardization)        │
                               └──────────────────────┬───────────────────────┘
                                                      │
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │         SIGMA & YARA THREAT ENGINE           │
                               │ (Rule Matching & IOC Reputation Enrichment)  │
                               └──────────────────────┬───────────────────────┘
                                                      │
                                   ┌──────────────────┴──────────────────┐
                                   ▼                                     ▼
                      ┌─────────────────────────┐           ┌─────────────────────────┐
                      │    MONGODB DATABASE     │           │   SOCKET.IO WEBSOCKET   │
                      │  (18 Schemas & Logs)    │           │ (Realtime Broadcasts)   │
                      └────────────┬────────────┘           └────────────┬────────────┘
                                   │                                     │
                                   └──────────────────┬──────────────────┘
                                                      │
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │           NEXT.JS 15 SOC DASHBOARD           │
                               │    (Vercel Deployed Cyber-Dark Glass UI)     │
                               └──────────────────────┬───────────────────────┘
                                                      │
                                                      ▼
                               ┌──────────────────────────────────────────────┐
                               │       AUTOMATED CONTAINMENT PLAYBOOKS        │
                               │  Host Isolation | IP Block | Revoke Access   │
                               └──────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend (User Interface & SOC Dashboard)
- **Framework**: Next.js 15 (App Router), React 18, TypeScript
- **Styling**: Vanilla CSS Modules, TailwindCSS 3.4, Custom Cyber-Dark Glassmorphism Design System
- **Animation & Graphics**: Framer Motion, Recharts, Chart.js, Lucide Icons
- **Realtime Networking**: Socket.IO Client, Axios API Client

### Backend (Core Microservice Engine)
- **Runtime**: Node.js v18+ / v20+
- **Framework**: Express.js
- **Database**: MongoDB Atlas / Mongoose ORM (18 optimized schemas)
- **Queueing & Async Jobs**: BullMQ, Redis
- **Security & Middleware**: Helmet, CORS, Express-Rate-Limit, JSON Web Tokens (JWT), bcryptjs
- **Reporting Engine**: PDFKit (PDF generation), ExcelJS (Excel workbooks), json2csv (CSV exports)

---

## 🚀 Vercel Deployment Guide (Frontend)

The frontend is built with Next.js 15 and fully optimized for instant deployment on **Vercel**.

### Option A: Direct Deployment via Vercel Dashboard (Recommended)

1. **Push your repository to GitHub**.
2. Go to **[Vercel Dashboard](https://vercel.com/new)** and click **Add New Project**.
3. Import your GitHub repository: `arunsakthi2802-star/-XDR-Threat-Detection-Platform`.
4. Configure Project Settings:
   - **Framework Preset**: `Next.js` (automatically detected via root `package.json` and `frontend/package.json`)
   - **Root Directory**:
     - *Zero-Config (Default `./`)*: The root `package.json` delegates builds to `frontend/`.
     - *Alternative*: Click Edit next to **Root Directory** and select `frontend`.
   - **Build Command**: `npm run build`
   - **Output Directory**: `frontend/.next` (or `.next` if Root Directory is set to `frontend`)
5. Set **Environment Variables** in Vercel:
   ```env
   NEXT_PUBLIC_BACKEND_URL=https://your-backend-api.onrender.com
   NEXT_PUBLIC_SOCKET_URL=https://your-backend-api.onrender.com
   ```
6. Click **Deploy**. Vercel will build and host your SOC Dashboard globally on a `*.vercel.app` domain.

### Option B: Deploying via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Navigate to project root or frontend folder
cd frontend

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

---

## ⚡ Backend & Database Deployment

Because the backend uses WebSockets (Socket.IO) and persistent database connections, we recommend deploying the `backend/` microservice to **Render**, **Railway**, **Fly.io**, or **AWS EC2** / **Docker**.

### Deploying Backend on Render

1. Create a **New Web Service** on [Render](https://render.com).
2. Connect your GitHub repository.
3. Set **Root Directory**: `backend`
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. Add Environment Variables:
   ```env
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/xdr_threat_platform?retryWrites=true&w=majority
   JWT_SECRET=your_production_jwt_secret_key
   CORS_ORIGIN=https://your-frontend.vercel.app
   ```
7. Deploy service and copy your live backend URL (e.g. `https://xdr-backend.onrender.com`).

---

## 💻 Local Quickstart & Setup

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- **MongoDB**: Local MongoDB server or MongoDB Atlas Connection String
- **Git**: Installed on system

### 1. Clone Repository
```bash
git clone https://github.com/arunsakthi2802-star/-XDR-Threat-Detection-Platform.git
cd -XDR-Threat-Detection-Platform
```

### 2. Configure & Start Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# (Optional) Seed sample security telemetry into MongoDB
npm run seed

# Start backend server in dev mode
npm run dev
```
Backend will start on `http://localhost:5000`.

### 3. Start Next.js Frontend Dashboard
Open a new terminal window:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Next.js development server
npm run dev
```
Open **`http://localhost:3000`** in your browser to access the live SOC Platform.

### 4. Run Telemetry Log Ingestion Simulator (Optional)
To stream simulated high-velocity security logs into the platform in real time:
```bash
node scripts/run_simulator.js
```

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
| Variable | Required | Description | Default |
| :--- | :---: | :--- | :--- |
| `PORT` | Yes | Backend HTTP & Socket port | `5000` |
| `NODE_ENV` | Yes | Environment mode (`development`/`production`) | `development` |
| `MONGODB_URI` | Yes | MongoDB Atlas or local connection string | `mongodb://localhost:27017/xdr_threat_platform` |
| `JWT_SECRET` | Yes | Secret key for signing JWT access tokens | Secret string |
| `CORS_ORIGIN` | Yes | Allowed frontend origin URL for CORS | `http://localhost:3000` |
| `VIRUSTOTAL_API_KEY` | No | VirusTotal v3 API key for IOC enrichment | Optional |
| `ABUSEIPDB_API_KEY` | No | AbuseIPDB API key for IP reputation lookup | Optional |

### Frontend (`frontend/.env`)
| Variable | Required | Description | Default |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_BACKEND_URL` | Yes | Production backend URL for API rewrites | `http://localhost:5000` |
| `NEXT_PUBLIC_SOCKET_URL` | Yes | Production WebSockets server URL | `http://localhost:5000` |

---

## 📡 REST API Reference

| Endpoint | Method | Description | Access |
| :--- | :---: | :--- | :--- |
| `/api/auth/login` | `POST` | Authenticate user & receive JWT token | Public |
| `/api/auth/me` | `GET` | Get authenticated user profile & permissions | Authenticated |
| `/api/dashboard/stats` | `GET` | Fetch executive SOC overview metrics & charts | Authenticated |
| `/api/logs` | `GET` | Query normalized OCSF security logs with filters | Authenticated |
| `/api/logs/ingest` | `POST` | Ingest new log payload for threat evaluation | API Key / Ingest Agent |
| `/api/alerts` | `GET` | List active threats, severity, and status | Authenticated |
| `/api/alerts/:id/status` | `PUT` | Acknowledge, investigate, or close an alert | SOC Analyst / Admin |
| `/api/incidents` | `GET/POST` | Manage incident cases and trigger playbooks | SOC Manager / Admin |
| `/api/assets` | `GET/POST` | Fetch or register enterprise assets & devices | Authenticated |
| `/api/threat-intel/lookup` | `POST` | Query IOC reputation across threat feeds | Authenticated |
| `/api/reports/pdf` | `GET` | Stream generated PDF executive report | Authenticated |
| `/api/reports/excel` | `GET` | Download Excel workbook of security alerts | Authenticated |
| `/api/audit-logs` | `GET` | Read immutable SOC analyst audit logs | Auditor / Admin |

---

## 📁 Project Directory Structure

```text
-XDR-Threat-Detection-Platform/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── server.js               # Main Express & Socket.IO Entry Point
│       ├── config/                 # DB & Auth Configurations
│       ├── models/                 # 18 Mongoose Database Schemas
│       ├── controllers/            # Controller Logic (Auth, Alerts, Logs, Incidents, etc.)
│       ├── routes/                 # Express API Endpoint Routes
│       ├── services/               # Sigma/YARA Threat Engine & Intel Feeds
│       ├── middleware/             # JWT Authentication & RBAC Policy Guards
│       └── seeders/                # Database Seeder (seedData.js)
├── frontend/
│   ├── .env.example
│   ├── vercel.json                 # Standalone Frontend Vercel Config
│   ├── next.config.js              # Next.js Config with API Proxy Rewrites
│   ├── tailwind.config.js          # TailwindCSS Cyber-Dark Theme Setup
│   ├── tsconfig.json               # TypeScript Configuration
│   ├── package.json
│   └── src/
│       └── app/
│           ├── globals.css         # Glassmorphism & Cyber Glow Styling
│           ├── layout.tsx          # Root Layout & Font Setup
│           └── page.tsx            # Complete SOC Dashboard Component
├── docker/
│   ├── Dockerfile.backend          # Production Dockerfile for Backend
│   └── Dockerfile.frontend         # Production Dockerfile for Frontend
├── docker-compose.yml              # Container Orchestration (Frontend, Backend, MongoDB, Redis)
├── vercel.json                     # Root Vercel Monorepo Build Configuration
├── scripts/
│   └── run_simulator.js            # Realtime Log Ingestion Telemetry Simulator
├── documentation/
│   ├── ARCHITECTURE.md             # In-depth System Architecture Blueprint
│   ├── DATABASE_SCHEMA.md          # Complete Schema Definitions
│   ├── API_DOCUMENTATION.md        # Comprehensive Endpoint Spec
│   └── INSTALLATION_GUIDE.md       # On-Premise Installation Specs
└── README.md                       # Project Documentation
```

---

## 👤 Author & License

Developed by **Priyadharshan M** for Enterprise Cybersecurity & SOC Operations.

Distributed under the **MIT License**. See `LICENSE` for more information.

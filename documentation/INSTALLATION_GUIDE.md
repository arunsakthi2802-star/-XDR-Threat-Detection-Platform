# Installation & Deployment Guide

## Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6.0 or higher)
- Docker & Docker Compose (optional for containerized deployment)

---

## Local Quickstart Setup

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Seed Initial Data
```bash
npm run seed
```
*Creates initial Admin (`admin@xdr-soc.sec`), SOC Analysts, Assets, Telemetry, Alerts, Incidents, IOCs, and MITRE data in MongoDB.*

### Step 3: Start Backend Express Server
```bash
npm run dev
# Server will run on http://localhost:5000
```

### Step 4: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 5: Start Next.js Frontend Dashboard
```bash
npm run dev
# Dashboard accessible at http://localhost:3000
```

---

## Production Docker Deployment

To launch the full containerized stack (Next.js Frontend + Express Backend + MongoDB + Redis):

```bash
docker-compose up --build -d
```

Access the enterprise SOC platform at `http://localhost:3000`.

---

## Log Ingestion Simulator

To test real-time threat detection and live Socket.IO alert streaming:

```bash
node scripts/run_simulator.js
```

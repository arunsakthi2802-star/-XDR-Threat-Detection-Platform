# Enterprise XDR Threat Detection Platform - Architecture Specification

## Overview
The Extended Detection and Response (XDR) Threat Detection Platform integrates security telemetry across endpoints, network firewalls, servers, and cloud infrastructure to deliver unified threat visibility, automated detection, real-time alert routing, SOC graph investigation, and AI-driven incident response.

```
 +-----------------------------------------------------------------------+
 |                         LOG INGESTION LAYER                           |
 |  Windows Event Logs / Linux Syslog / Fortinet / Cisco / AWS Trail     |
 +-----------------------------------+-----------------------------------+
                                     |
                                     v
 +-----------------------------------------------------------------------+
 |                    NORMALIZATION & RULE DETECTOR                      |
 |  - Open Cybersecurity Schema Framework (OCSF) Normalization          |
 |  - Sigma & YARA Rule Engine                                           |
 |  - IOC Threat Intelligence Matcher (VirusTotal, AbuseIPDB, MISP)     |
 +-----------------------------------+-----------------------------------+
                                     |
                                     v
 +-----------------------------------------------------------------------+
 |                    MONGODB STORAGE & REALTIME BUS                     |
 |  - High-throughput indexing (Logs, Alerts, Incidents, Assets)        |
 |  - Socket.IO WebSockets for Analyst Dashboard streaming               |
 +-----------------------------------+-----------------------------------+
                                     |
                                     v
 +-----------------------------------------------------------------------+
 |                     DARK GLASS CYBER SOC UI                           |
 |  - Next.js 15 / React 19 / Tailwind / Framer Motion / Recharts        |
 |  - AI Security Copilot Assistant & Interactive Threat Graphs          |
 +-----------------------------------------------------------------------+
```

## Security & Design Principles
1. **Zero-Trust Role Enforcements (RBAC)**: Role-based access guards (`Admin`, `SOC Manager`, `SOC Analyst`, `Read Only`).
2. **Defensive API Hardening**: Helmet HTTP security headers, JWT token rotation, bcrypt password hashing (12 salt rounds), rate-limiting middleware.
3. **Sub-second Realtime Alerting**: WebSockets push live security alerts directly to the SOC interface with audio alert support.

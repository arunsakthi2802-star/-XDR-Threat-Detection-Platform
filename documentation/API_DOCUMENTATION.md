# REST API Reference - XDR Threat Detection Platform

## Base URL
`http://localhost:5000/api`

---

## 1. Authentication
- `POST /auth/signup` - Register a new user account.
- `POST /auth/login` - Authenticate user credentials and retrieve JWT pair.
- `GET /auth/profile` - Fetch profile of currently authenticated user.

## 2. SOC Dashboard
- `GET /dashboard/stats` - Fetch security score, risk score, alert counters, threat trends, and MITRE matrix overview.

## 3. Assets & Telemetry
- `GET /assets` - List all registered endpoints, servers, and firewalls.
- `POST /assets` - Register a new asset.
- `GET /assets/:id` - Fetch asset details along with real-time telemetry.

## 4. Log Engine
- `GET /logs` - Query and filter log event stream.
- `POST /logs/ingest` - Ingest raw log payload for real-time normalization and rule evaluation.

## 5. Alert Management
- `GET /alerts` - Retrieve security alerts by severity or status.
- `PATCH /alerts/:id/status` - Acknowledge, escalate, or close an alert.

## 6. Incident Response & Playbooks
- `GET /incidents` - List active incident cases.
- `POST /incidents` - Create a new security incident case.
- `POST /incidents/:id/playbook` - Trigger automated containment playbook (e.g. host network isolation).

## 7. Threat Intelligence
- `POST /threat-intel/lookup` - Query IP, MD5/SHA256 hash, or domain reputation across VirusTotal and AbuseIPDB.
- `GET /threat-intel` - Fetch recent IOC threat feed records.

## 8. AI Security Assistant
- `POST /ai-copilot/chat` - Send query prompt to AI SOC Copilot for instant analysis.
- `POST /ai-copilot/analyze-alert` - Request automated AI breakdown and remediation steps for an alert.

## 9. Reports & Audits
- `GET /reports` - List available executive reports.
- `POST /reports/generate` - Trigger PDF, Excel, or CSV report generation.
- `GET /audit` - Retrieve system audit trail logs.

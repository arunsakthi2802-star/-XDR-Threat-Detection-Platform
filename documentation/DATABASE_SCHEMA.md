# Database Schema & MongoDB Models

## Collections Overview (18 Schema Collections)

1. `users`: Stores user authentication details, role, 2FA settings, avatar, and last login.
2. `roles`: Role definitions and permission matrices.
3. `permissions`: Module actions (`create`, `read`, `update`, `delete`, `execute`).
4. `assets`: System inventory of endpoints, servers, firewalls, and cloud instances with risk levels and IP/MAC mappings.
5. `endpoints`: Deep telemetry metrics (CPU, RAM, disk, running processes, USB connections, registry changes).
6. `servers`: Server role metadata, open ports, active connection counts.
7. `firewalls`: Firewall vendor details, blocked/allowed packet counters, active IPS rules.
8. `logs`: Normalized security logs with indexed timestamps, source/destination IPs, and raw payloads.
9. `alerts`: Security alert alerts with severity ratings, SLA countdowns, and analyst assignment.
10. `threats`: Classified malware and attack vector profiles.
11. `threatintels`: Cached reputation scores from VirusTotal, AbuseIPDB, AlienVault OTX, and MISP.
12. `incidents`: Security incident cases with timeline tracking, evidence attachments, and playbook status.
13. `cases`: SOC case documentation and investigator notes.
14. `reports`: Generated PDF, Excel, and CSV audit reports.
15. `notifications`: Alert notifications sent across Slack, Teams, Email, and Browser Web Push.
16. `auditlogs`: Immutable audit trails logging every user action with IP and timestamp.
17. `iocs`: Known Indicators of Compromise (IPs, hashes, domains) with match counts.
18. `mitreattacks`: MITRE ATT&CK tactics and technique mappings.

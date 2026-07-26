const Alert = require('../models/Alert');
const Log = require('../models/Log');
const IOC = require('../models/IOC');

// Sigma and YARA Rule definitions
const SIGMA_YARA_RULES = [
  {
    id: 'SIG-001',
    name: 'LSASS Memory Credential Dumping',
    category: 'Credential Access',
    severity: 'Critical',
    mitreId: 'T1003.001',
    tactic: 'Credential Access',
    pattern: /lsass\.exe|procdump|mimikatz|sekurlsa/i
  },
  {
    id: 'SIG-002',
    name: 'WMI Volume Shadow Copy Deletion (Ransomware Behavior)',
    category: 'Ransomware',
    severity: 'Critical',
    mitreId: 'T1490',
    tactic: 'Impact',
    pattern: /vssadmin\.exe\s+delete\s+shadows|wmic\s+shadowcopy\s+delete/i
  },
  {
    id: 'SIG-003',
    name: 'Suspicious PowerShell Encoded Command Execution',
    category: 'Execution',
    severity: 'High',
    mitreId: 'T1059.001',
    tactic: 'Execution',
    pattern: /powershell\.exe.*-enc(odedcommand)?\s+[A-Za-z0-9+/=]{20,}/i
  },
  {
    id: 'SIG-004',
    name: 'SSH Brute Force Attack Threshold Exceeded',
    category: 'Brute Force',
    severity: 'High',
    mitreId: 'T1110.001',
    tactic: 'Credential Access',
    pattern: /Failed password for.*ssh2|Failed SSH login/i
  },
  {
    id: 'SIG-005',
    name: 'Potential Port Scan / Reconnaissance Activity',
    category: 'Reconnaissance',
    severity: 'Medium',
    mitreId: 'T1046',
    tactic: 'Discovery',
    pattern: /Nmap|SYN Scan|Port Scan|Masscan/i
  },
  {
    id: 'SIG-006',
    name: 'Suspicious USB Device Insertion Event',
    category: 'Initial Access',
    severity: 'Medium',
    mitreId: 'T1091',
    tactic: 'Initial Access',
    pattern: /USBSTOR|Storage Device Inserted|Mass Storage Connected/i
  }
];

class ThreatDetectionEngine {
  async processLog(rawLogData, io = null) {
    const { source, rawLog, assetId, sourceIp, destinationIp, user, host, processName, hash } = rawLogData;

    let detectedSeverity = 'Info';
    let matchedRules = [];
    let isThreat = false;
    let ruleMatched = null;

    // 1. Check Rule Engine (Sigma / YARA)
    for (const rule of SIGMA_YARA_RULES) {
      if (rule.pattern.test(rawLog) || (processName && rule.pattern.test(processName))) {
        isThreat = true;
        detectedSeverity = rule.severity;
        matchedRules.push(rule.name);
        ruleMatched = rule;
        break;
      }
    }

    // 2. Check IOC Matching Engine
    if (sourceIp || hash) {
      const iocMatch = await IOC.findOne({
        $or: [
          { value: sourceIp },
          { value: hash }
        ]
      });

      if (iocMatch) {
        isThreat = true;
        detectedSeverity = iocMatch.severity;
        matchedRules.push(`IOC Match: ${iocMatch.value} (${iocMatch.threatActor})`);
        iocMatch.matchesCount += 1;
        iocMatch.lastSeen = new Date();
        await iocMatch.save();
      }
    }

    // 3. Save Normalized Log
    const newLog = new Log({
      source: source || 'Windows',
      severity: isThreat ? detectedSeverity : 'Info',
      eventCategory: ruleMatched ? ruleMatched.category : 'System Telemetry',
      rawLog,
      normalizedJson: {
        timestamp: new Date(),
        sourceIp: sourceIp || '192.168.1.105',
        destinationIp: destinationIp || '10.0.4.15',
        user: user || 'SYSTEM',
        host: host || 'WIN-DC-01',
        processName: processName || 'svchost.exe',
        hash: hash || ''
      },
      assetId: assetId || null,
      isThreatDetected: isThreat,
      matchedRules
    });

    await newLog.save();

    // 4. Create Alert if Threat Detected
    if (isThreat) {
      const newAlert = new Alert({
        title: ruleMatched ? ruleMatched.name : `Threat Detected: ${matchedRules[0]}`,
        description: `Detection Engine triggered on host ${host || 'Unknown'}. Log payload: "${rawLog.substring(0, 150)}..."`,
        severity: detectedSeverity,
        status: 'New',
        category: ruleMatched ? ruleMatched.category : 'Malware Detection',
        sourceAssetHost: host || 'WIN-DC-01',
        sourceIp: sourceIp || '192.168.1.105',
        targetIp: destinationIp || '10.0.4.15',
        mitreTechniqueId: ruleMatched ? ruleMatched.mitreId : 'T1059',
        mitreTactic: ruleMatched ? ruleMatched.tactic : 'Execution',
        matchedRule: ruleMatched ? ruleMatched.id : 'IOC-MATCH',
        iocValue: hash || sourceIp || '',
        timeline: [{
          action: 'Alert Generated',
          actor: 'Threat Detection Engine',
          timestamp: new Date(),
          notes: 'Auto-triggered by log ingest stream'
        }]
      });

      await newAlert.save();

      // Broadcast real-time WebSocket alert
      if (io) {
        io.emit('new_alert', newAlert);
        io.emit('log_stream', newLog);
      }

      return { isThreat: true, alert: newAlert, log: newLog };
    } else {
      if (io) {
        io.emit('log_stream', newLog);
      }
      return { isThreat: false, log: newLog };
    }
  }
}

module.exports = new ThreatDetectionEngine();

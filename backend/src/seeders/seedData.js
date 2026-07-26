const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch (e) {}

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('../models/User');
const Asset = require('../models/Asset');
const Endpoint = require('../models/Endpoint');
const Server = require('../models/Server');
const Firewall = require('../models/Firewall');
const Alert = require('../models/Alert');
const Incident = require('../models/Incident');
const Log = require('../models/Log');
const IOC = require('../models/IOC');
const MitreAttack = require('../models/MitreAttack');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/xdr_threat_platform';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for Seeding...');

    // Clear collections
    await Promise.all([
      User.deleteMany({}),
      Asset.deleteMany({}),
      Endpoint.deleteMany({}),
      Server.deleteMany({}),
      Firewall.deleteMany({}),
      Alert.deleteMany({}),
      Incident.deleteMany({}),
      Log.deleteMany({}),
      IOC.deleteMany({}),
      MitreAttack.deleteMany({})
    ]);

    // 1. Seed Users
    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('Admin@123456', salt);
    const analystPass = await bcrypt.hash('Analyst@123456', salt);

    const users = await User.insertMany([
      { name: 'Priyadharshan M (Admin)', email: 'admin@xdr-soc.sec', passwordHash: adminPass, role: 'Admin' },
      { name: 'Alex Vance (SOC Manager)', email: 'alex.vance@xdr-soc.sec', passwordHash: analystPass, role: 'SOC Manager' },
      { name: 'Sarah Connor (Lead Analyst)', email: 'sarah.c@xdr-soc.sec', passwordHash: analystPass, role: 'SOC Analyst' },
      { name: 'Auditor ReadOnly', email: 'auditor@xdr-soc.sec', passwordHash: analystPass, role: 'Read Only' }
    ]);
    console.log('Users Seeded.');

    // 2. Seed Assets
    const assets = await Asset.insertMany([
      { name: 'WIN-DC-01', type: 'Server', ipAddress: '192.168.1.10', macAddress: '00:1A:2B:3C:4D:5E', os: 'Windows Server 2022', installedSoftware: ['Active Directory', 'DNS', 'CrowdStrike Agent'], owner: 'Infrastructure Team', riskLevel: 'Critical', riskScore: 85, status: 'Compromised' },
      { name: 'CORP-LAPTOP-88', type: 'Endpoint', ipAddress: '192.168.1.105', macAddress: 'A4:5E:60:11:22:33', os: 'Windows 11 Enterprise', installedSoftware: ['Chrome', 'Office 365', 'VPN Client'], owner: 'Finance - John Doe', riskLevel: 'High', riskScore: 68, status: 'Online' },
      { name: 'FW-CORE-01', type: 'Firewall', ipAddress: '192.168.1.1', macAddress: '70:81:05:AA:BB:CC', os: 'FortiOS v7.4', installedSoftware: ['IPS Engine', 'Antivirus'], owner: 'Network Sec', riskLevel: 'Low', riskScore: 12, status: 'Online' },
      { name: 'KALI-PENTEST-NODE', type: 'Endpoint', ipAddress: '192.168.1.200', macAddress: '00:0C:29:88:99:AA', os: 'Kali Linux 2024', installedSoftware: ['Nmap', 'Metasploit', 'Wireshark'], owner: 'SecOps Sandbox', riskLevel: 'Medium', riskScore: 45, status: 'Online' }
    ]);
    console.log('Assets Seeded.');

    // 3. Seed Endpoint, Server & Firewall Telemetry
    await Endpoint.create({
      assetId: assets[1]._id,
      hostname: 'CORP-LAPTOP-88',
      cpuUsage: 48,
      ramUsage: 72,
      diskUsage: 55,
      activeProcesses: [
        { name: 'powershell.exe', pid: 4820, cpu: 32, ram: 140, path: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe', isSuspicious: true },
        { name: 'chrome.exe', pid: 1042, cpu: 8, ram: 420, path: 'C:\\Program Files\\Google\\Chrome\\chrome.exe', isSuspicious: false }
      ],
      connectedUSBs: [{ deviceName: 'SanDisk Ultra USB 3.0', vendorId: '0781:5581', connectedAt: new Date() }]
    });

    await Server.create({
      assetId: assets[0]._id,
      serverRole: 'Primary Domain Controller (AD DS)',
      openPorts: [{ port: 53, service: 'DNS', protocol: 'UDP' }, { port: 445, service: 'SMB', protocol: 'TCP' }, { port: 389, service: 'LDAP', protocol: 'TCP' }],
      activeConnections: 142
    });

    await Firewall.create({
      assetId: assets[2]._id,
      vendor: 'Fortinet',
      blockedPackets24h: 89450,
      threatsBlocked: 512
    });
    console.log('Telemetry Seeded.');

    // 4. Seed Alerts
    const alerts = await Alert.insertMany([
      {
        title: 'LSASS Memory Access / Credential Dumping Attempt',
        description: 'Process mimikatz.exe executed privilege escalation call to extract domain credentials from LSASS memory.',
        severity: 'Critical',
        status: 'In Progress',
        category: 'Credential Access',
        sourceAssetHost: 'WIN-DC-01',
        sourceIp: '185.220.101.4',
        targetIp: '192.168.1.10',
        mitreTechniqueId: 'T1003.001',
        mitreTactic: 'Credential Access',
        assignedAnalyst: users[2]._id,
        assignedAnalystName: users[2].name,
        matchedRule: 'SIG-001',
        iocValue: 'a1b2c3d4e5f678901234567890abcdef'
      },
      {
        title: 'Ransomware Pre-encryption Setup (VSSAdmin Shadow Copy Deletion)',
        description: 'Host CORP-LAPTOP-88 attempted vssadmin.exe delete shadows /all /quiet command.',
        severity: 'Critical',
        status: 'New',
        category: 'Ransomware',
        sourceAssetHost: 'CORP-LAPTOP-88',
        sourceIp: '192.168.1.105',
        targetIp: '192.168.1.105',
        mitreTechniqueId: 'T1490',
        mitreTactic: 'Impact',
        matchedRule: 'SIG-002'
      },
      {
        title: 'Suspicious Inbound SSH Port Scanning',
        description: 'External IP 45.33.32.156 probed 400+ ports within 30 seconds.',
        severity: 'High',
        status: 'Acknowledged',
        category: 'Reconnaissance',
        sourceAssetHost: 'FW-CORE-01',
        sourceIp: '45.33.32.156',
        targetIp: '192.168.1.1',
        mitreTechniqueId: 'T1046',
        mitreTactic: 'Discovery',
        matchedRule: 'SIG-005'
      }
    ]);
    console.log('Alerts Seeded.');

    // 5. Seed Incident Case
    await Incident.create({
      incidentNumber: 'INC-2026-0101',
      title: 'Active Ransomware & LSASS Credential Exfiltration Campaign',
      severity: 'Critical',
      status: 'In Progress',
      assignedAnalyst: users[2]._id,
      assignedAnalystName: users[2].name,
      affectedAssets: [assets[0]._id, assets[1]._id],
      alertsCount: 2,
      rootCause: 'Compromised domain admin credential via phishing payload on CORP-LAPTOP-88.',
      playbookStatus: 'Not Started',
      timelineEvents: [
        { timestamp: new Date(Date.now() - 3600000), event: 'Phishing email link clicked by user John Doe', actor: 'CORP-LAPTOP-88' },
        { timestamp: new Date(Date.now() - 1800000), event: 'LSASS process memory accessed via mimikatz', actor: 'WIN-DC-01' }
      ]
    });
    console.log('Incidents Seeded.');

    // 6. Seed IOCs
    await IOC.insertMany([
      { value: '185.220.101.4', type: 'IPv4', severity: 'Critical', description: 'Known Cobalt Strike C2 Infrastructure Node', threatActor: 'APT29' },
      { value: '45.33.32.156', type: 'IPv4', severity: 'High', description: 'Scanner Botnet Node', threatActor: 'Mirai Variant' },
      { value: 'a1b2c3d4e5f678901234567890abcdef', type: 'MD5', severity: 'Critical', description: 'LockBit 3.0 Ransomware Dropper Binary', threatActor: 'LockBit Supporter' }
    ]);
    console.log('IOCs Seeded.');

    // 7. Seed MITRE ATT&CK Matrix Data
    await MitreAttack.insertMany([
      { tacticId: 'TA0001', tacticName: 'Initial Access', techniqueId: 'T1566', techniqueName: 'Phishing', description: 'Spearphishing Attachment and Link', activeThreatCount: 3 },
      { tacticId: 'TA0002', tacticName: 'Execution', techniqueId: 'T1059', techniqueName: 'Command & Scripting Interpreter', description: 'PowerShell / CMD Execution', activeThreatCount: 5 },
      { tacticId: 'TA0006', tacticName: 'Credential Access', techniqueId: 'T1003', techniqueName: 'OS Credential Dumping', description: 'LSASS / SAM Registry Access', activeThreatCount: 2 },
      { tacticId: 'TA0040', tacticName: 'Impact', techniqueId: 'T1490', techniqueName: 'Inhibit System Recovery', description: 'Deletion of Volume Shadow Copies', activeThreatCount: 1 }
    ]);
    console.log('MITRE Data Seeded.');

    console.log('\n--- SEEDING COMPLETED SUCCESSFULLY ---');
    process.exit(0);
  } catch (err) {
    console.error('Seeding Error:', err);
    process.exit(1);
  }
};

seedData();

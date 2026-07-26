const http = require('http');

const sampleLogs = [
  {
    source: 'Windows',
    severity: 'Critical',
    eventCategory: 'Credential Access',
    rawLog: 'Process mimikatz.exe (PID: 5120) attempted OpenProcess memory read call on lsass.exe',
    sourceIp: '185.220.101.4',
    destinationIp: '192.168.1.10',
    user: 'CORP\\administrator',
    host: 'WIN-DC-01',
    processName: 'mimikatz.exe',
    hash: 'a1b2c3d4e5f678901234567890abcdef'
  },
  {
    source: 'Windows',
    severity: 'Critical',
    eventCategory: 'Ransomware',
    rawLog: 'Executed vssadmin.exe delete shadows /all /quiet command on host CORP-LAPTOP-88',
    sourceIp: '192.168.1.105',
    destinationIp: '192.168.1.105',
    user: 'FinanceUser',
    host: 'CORP-LAPTOP-88',
    processName: 'vssadmin.exe'
  },
  {
    source: 'Fortinet',
    severity: 'High',
    eventCategory: 'Reconnaissance',
    rawLog: 'FortiGate IPS: Inbound TCP SYN Flood detected from 45.33.32.156 targeting port 22',
    sourceIp: '45.33.32.156',
    destinationIp: '192.168.1.1',
    user: 'N/A',
    host: 'FW-CORE-01'
  }
];

function sendLog(logData) {
  const data = JSON.stringify(logData);
  const req = http.request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/logs/ingest',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  }, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => console.log(`[Simulator] Ingest Status ${res.statusCode}:`, body));
  });

  req.on('error', (e) => console.error('[Simulator Error]', e.message));
  req.write(data);
  req.end();
}

console.log('--- XDR REALTIME LOG INGESTION SIMULATOR STARTED ---');
setInterval(() => {
  const randomLog = sampleLogs[Math.floor(Math.random() * sampleLogs.length)];
  sendLog(randomLog);
}, 5000);

const Log = require('../models/Log');
const Alert = require('../models/Alert');
const Asset = require('../models/Asset');

exports.getInvestigationGraph = async (req, res) => {
  try {
    const { target } = req.query; // Host, IP, or Hash

    // Generate graph nodes and links for SOC investigation visualizer
    const nodes = [
      { id: 'attacker_ip', label: target || '185.220.101.4', type: 'Attacker IP', risk: 'Critical', color: '#FF3366' },
      { id: 'firewall_gateway', label: 'FW-CORE-01 (Fortinet)', type: 'Firewall', risk: 'Low', color: '#00F0FF' },
      { id: 'target_host', label: 'WIN-DC-01', type: 'Endpoint', risk: 'High', color: '#FF9900' },
      { id: 'malicious_process', label: 'powershell.exe (PID: 4820)', type: 'Process', risk: 'Critical', color: '#FF3366' },
      { id: 'compromised_user', label: 'CORP\\administrator', type: 'User Account', risk: 'High', color: '#CC00FF' },
      { id: 'malware_hash', label: 'a1b2c3d4e5f67890 (LockBit)', type: 'MD5 Hash', risk: 'Critical', color: '#FF3366' }
    ];

    const links = [
      { source: 'attacker_ip', target: 'firewall_gateway', label: 'Inbound SSH Scan' },
      { source: 'firewall_gateway', target: 'target_host', label: 'Port Forward 22->445' },
      { source: 'target_host', target: 'compromised_user', label: 'Logon Event 4624' },
      { source: 'compromised_user', target: 'malicious_process', label: 'Spawn Process' },
      { source: 'malicious_process', target: 'malware_hash', label: 'Drop Payload' }
    ];

    res.json({ nodes, links });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

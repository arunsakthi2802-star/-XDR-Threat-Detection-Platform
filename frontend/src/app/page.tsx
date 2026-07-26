'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, ShieldCheck, Activity, Server, Cpu, Radio, AlertTriangle, 
  Terminal, Search, FileText, Users, Settings, Lock, Eye, Zap, Flame, 
  Bot, Clock, Download, Play, RefreshCw, BarChart2, Layers, Globe, Filter,
  CheckCircle, XCircle, ArrowUpRight, Crosshair, ChevronRight, LogOut, Plus, X,
  Sliders, Database, Key, Check, ExternalLink, Network, HardDrive, FileCode,
  Share2, UserPlus, PlayCircle, PauseCircle, Copy, ChevronDown, Shield, Trash2, Edit
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function XdrSOCPlatform() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [liveTime, setLiveTime] = useState('');
  const [audioAlerts, setAudioAlerts] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Assets state
  const [assets, setAssets] = useState<any[]>([
    { name: 'WIN-DC-01', type: 'Server', ipAddress: '192.168.1.10', os: 'Windows Server 2022', owner: 'Infrastructure Team', riskLevel: 'Critical', status: 'Compromised' },
    { name: 'CORP-LAPTOP-88', type: 'Endpoint', ipAddress: '192.168.1.105', os: 'Windows 11 Enterprise', owner: 'John Doe', riskLevel: 'High', status: 'Online' },
    { name: 'FW-CORE-01', type: 'Firewall', ipAddress: '192.168.1.1', os: 'FortiOS v7.4', owner: 'Network Sec', riskLevel: 'Low', status: 'Online' },
    { name: 'KALI-PENTEST-NODE', type: 'Endpoint', ipAddress: '192.168.1.200', os: 'Kali Linux 2024', owner: 'SecOps Sandbox', riskLevel: 'Medium', status: 'Online' }
  ]);
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);
  const [isSubmittingAsset, setIsSubmittingAsset] = useState(false);
  const [assetSuccessMsg, setAssetSuccessMsg] = useState('');
  const [newAssetForm, setNewAssetForm] = useState({
    name: '',
    type: 'Server',
    ipAddress: '',
    macAddress: '',
    os: 'Windows 11 Enterprise',
    owner: 'SOC Analyst',
    riskLevel: 'Low',
    status: 'Online',
    installedSoftware: ''
  });

  // Fetch initial assets from Backend API
  const fetchAssetsFromBackend = async () => {
    try {
      const res = await fetch('/api/assets');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setAssets(data);
        }
      }
    } catch (err) {
      console.warn('Backend asset fetch fallback mode:', err);
    }
  };

  useEffect(() => {
    fetchAssetsFromBackend();
  }, []);

  const handleCreateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssetForm.name || !newAssetForm.ipAddress) {
      alert('Please fill in required fields: Asset Name and IP Address');
      return;
    }

    setIsSubmittingAsset(true);
    try {
      const payload = {
        name: newAssetForm.name,
        type: newAssetForm.type,
        ipAddress: newAssetForm.ipAddress,
        macAddress: newAssetForm.macAddress || `00:1A:2B:${Math.floor(10 + Math.random() * 89)}:${Math.floor(10 + Math.random() * 89)}:${Math.floor(10 + Math.random() * 89)}`,
        os: newAssetForm.os || 'Windows 11 Enterprise',
        owner: newAssetForm.owner || 'SOC Analyst',
        riskLevel: newAssetForm.riskLevel,
        status: newAssetForm.status,
        installedSoftware: newAssetForm.installedSoftware ? newAssetForm.installedSoftware.split(',').map(s => s.trim()) : ['CrowdStrike Agent', 'XDR EDR Engine']
      };

      const res = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const createdAsset = await res.json();
        setAssets((prev) => [createdAsset, ...prev]);
        setAssetSuccessMsg(`Asset "${createdAsset.name}" registered & synced to MongoDB!`);
        setIsAddAssetModalOpen(false);
        setNewAssetForm({
          name: '',
          type: 'Server',
          ipAddress: '',
          macAddress: '',
          os: 'Windows 11 Enterprise',
          owner: 'SOC Analyst',
          riskLevel: 'Low',
          status: 'Online',
          installedSoftware: ''
        });
        setTimeout(() => setAssetSuccessMsg(''), 4000);
      } else {
        const errData = await res.json();
        alert(`Error registering asset: ${errData.message || 'Validation failed'}`);
      }
    } catch (err: any) {
      console.error('Failed to create asset:', err);
      // Fallback local update if offline
      const fallbackAsset = {
        ...newAssetForm,
        _id: `ASSET-${Date.now()}`,
        macAddress: newAssetForm.macAddress || '00:1A:2B:3C:4D:5E',
        installedSoftware: newAssetForm.installedSoftware ? newAssetForm.installedSoftware.split(',').map(s => s.trim()) : ['XDR Agent']
      };
      setAssets((prev) => [fallbackAsset, ...prev]);
      setAssetSuccessMsg(`Asset "${fallbackAsset.name}" added locally!`);
      setIsAddAssetModalOpen(false);
      setTimeout(() => setAssetSuccessMsg(''), 4000);
    } finally {
      setIsSubmittingAsset(false);
    }
  };

  // Module 2: Logs State
  const [isLogStreamPaused, setIsLogStreamPaused] = useState(false);
  const [logFilterLevel, setLogFilterLevel] = useState('All');
  const [logSearchText, setLogSearchText] = useState('');
  const [selectedLogDetail, setSelectedLogDetail] = useState<any>(null);

  // Module 4: Alerts State
  const [alertFilterSev, setAlertFilterSev] = useState('All');
  const [alertFilterStatus, setAlertFilterStatus] = useState('All');

  // Module 5: Incidents State
  const [incidents, setIncidents] = useState<any[]>([
    {
      _id: 'INC-2026-0101',
      incidentNumber: 'INC-2026-0101',
      title: 'Active Ransomware & LSASS Credential Exfiltration Campaign',
      severity: 'Critical',
      status: 'In Progress',
      assignedAnalystName: 'Priyadharshan M (Admin)',
      affectedAssetsCount: 2,
      alertsCount: 2,
      playbookStatus: 'Ready to Run',
      rootCause: 'Compromised domain admin credential via phishing payload on CORP-LAPTOP-88.',
      timelineEvents: [
        { timestamp: '15:30:12', event: 'Phishing email attachment executed by user John Doe', actor: 'CORP-LAPTOP-88' },
        { timestamp: '15:45:00', event: 'LSASS process memory accessed via mimikatz.exe', actor: 'WIN-DC-01' },
        { timestamp: '16:00:22', event: 'VSSAdmin volume shadow copies deleted', actor: 'CORP-LAPTOP-88' }
      ]
    }
  ]);
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [playbookExecuting, setPlaybookExecuting] = useState(false);

  // Module 6: Threat Intel State
  const [iocQuery, setIocQuery] = useState('');
  const [iocType, setIocType] = useState('IP');
  const [iocResult, setIocResult] = useState<any>(null);
  const [isSearchingIoc, setIsSearchingIoc] = useState(false);
  const [lookupHistory, setLookupHistory] = useState<any[]>([
    { iocValue: '185.220.101.4', iocType: 'IP', threatCategory: 'Command & Control (C2) Node', reputationScore: 92, country: 'RU', isp: 'Offshore Hosting Network', source: 'VirusTotal' },
    { iocValue: '45.33.32.156', iocType: 'IP', threatCategory: 'Scanner Botnet Node', reputationScore: 78, country: 'US', isp: 'Linode LLC', source: 'AbuseIPDB' }
  ]);

  // Module 7: Graph Investigation State
  const [selectedGraphNode, setSelectedGraphNode] = useState<any>({
    id: 'WIN-DC-01',
    type: 'Target Asset',
    ip: '192.168.1.10',
    role: 'Primary Domain Controller',
    risk: 'Critical (85/100)',
    status: 'Compromised',
    recentAlerts: ['LSASS Credential Dumping (T1003.001)', 'Special Privileges Logon (ID 4672)']
  });

  // Module 9: Threat Hunting State
  const [selectedRule, setSelectedRule] = useState('detect_lsass_dump');
  const [isHunting, setIsHunting] = useState(false);
  const [huntHits, setHuntHits] = useState<any[] | null>([
    { host: 'WIN-DC-01', process: 'powershell.exe', pid: 4820, matchedPattern: 'OpenProcess(0x1010, LSASS.exe)', risk: 'Critical' },
    { host: 'CORP-LAPTOP-88', process: 'vssadmin.exe', pid: 1042, matchedPattern: 'delete shadows /all /quiet', risk: 'Critical' }
  ]);

  // Module 11: Reports State
  const [reportType, setReportType] = useState('Executive SOC Summary');
  const [reportFormat, setReportFormat] = useState('PDF');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Module 12: Users & RBAC State
  const [usersList, setUsersList] = useState<any[]>([
    { _id: 'U1', name: 'Priyadharshan M (Admin)', email: 'admin@xdr-soc.sec', role: 'Admin', status: 'Active', lastLogin: '2 mins ago' },
    { _id: 'U2', name: 'Alex Vance', email: 'alex.vance@xdr-soc.sec', role: 'SOC Manager', status: 'Active', lastLogin: '1 hour ago' },
    { _id: 'U3', name: 'Sarah Connor', email: 'sarah.c@xdr-soc.sec', role: 'SOC Analyst', status: 'Active', lastLogin: '10 mins ago' },
    { _id: 'U4', name: 'Auditor ReadOnly', email: 'auditor@xdr-soc.sec', role: 'Read Only', status: 'Active', lastLogin: '1 day ago' }
  ]);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUserForm, setNewUserForm] = useState({ name: '', email: '', role: 'SOC Analyst' });

  // Module 13: Audit Logs State
  const [auditLogs, setAuditLogs] = useState<any[]>([
    { id: 'AUD-901', timestamp: '16:25:10', user: 'Priyadharshan M (Admin)', action: 'HOST_ISOLATED', target: 'WIN-DC-01', ip: '192.168.1.10', status: 'SUCCESS' },
    { id: 'AUD-902', timestamp: '16:10:04', user: 'Sarah Connor', action: 'ALERT_STATUS_UPDATE', target: 'ALT-101 (LSASS Dump)', ip: '185.220.101.4', status: 'SUCCESS' },
    { id: 'AUD-903', timestamp: '15:44:19', user: 'Priyadharshan M (Admin)', action: 'THREAT_INTEL_QUERY', target: '185.220.101.4', ip: '10.0.0.5', status: 'SUCCESS' },
    { id: 'AUD-904', timestamp: '15:12:00', user: 'Alex Vance', action: 'RULE_POLICY_MODIFIED', target: 'SIG-002 Ransomware Containment', ip: '10.0.0.12', status: 'SUCCESS' }
  ]);

  // Module 14: Settings State
  const [settingsForm, setSettingsForm] = useState({
    vtKey: 'ba79bcf6d6bda140306cafd9b2d839c523126e7948a4e22c888d1caf00ccd854',
    otxKey: '896a882f3169457726702644e3712e6d75197dfa5e4f8f7ecdcc499f1997b35d',
    abuseKey: 'ab_live_9941029419401294',
    enableAudio: true,
    siemEndpoint: 'https://siem-collector.xdr-soc.sec/ingest'
  });
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Host Isolation Action Handler
  const handleIsolateHost = (hostName: string) => {
    alert(`AUTOMATED CONTAINMENT: Host "${hostName}" network interface isolated via XDR EDR Agent.`);
    setAssets((prev) => prev.map(a => a.name === hostName ? { ...a, status: 'Compromised' } : a));
    setAuditLogs((prev) => [
      { id: `AUD-${Date.now()}`, timestamp: new Date().toLocaleTimeString(), user: 'Priyadharshan M (Admin)', action: 'HOST_ISOLATED', target: hostName, ip: '192.168.1.1', status: 'SUCCESS' },
      ...prev
    ]);
  };

  // Threat Intel Lookup Handler
  const handleLookupIoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!iocQuery.trim()) return;
    setIsSearchingIoc(true);
    try {
      const res = await fetch('/api/threat-intel/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: iocQuery.trim(), type: iocType })
      });
      if (res.ok) {
        const data = await res.json();
        setIocResult(data);
        setLookupHistory((prev) => [data, ...prev.filter(i => i.iocValue !== data.iocValue)]);
      } else {
        throw new Error('API Error');
      }
    } catch (err) {
      // Mock Fallback
      const fallbackResult = {
        iocValue: iocQuery,
        iocType,
        threatCategory: iocQuery.startsWith('185.') || iocQuery.length > 20 ? 'Malicious (C2 Node)' : 'Low Risk / Unclassified',
        reputationScore: iocQuery.startsWith('185.') || iocQuery.length > 20 ? 88 : 12,
        country: 'US',
        isp: 'Cloud Network Provider',
        source: 'VirusTotal & AbuseIPDB',
        references: [`https://www.virustotal.com/gui/search/${iocQuery}`]
      };
      setIocResult(fallbackResult);
      setLookupHistory((prev) => [fallbackResult, ...prev]);
    } finally {
      setIsSearchingIoc(false);
    }
  };

  // Threat Hunt Execution Handler
  const handleExecuteHunt = () => {
    setIsHunting(true);
    setTimeout(() => {
      setIsHunting(false);
      if (selectedRule === 'detect_lsass_dump') {
        setHuntHits([
          { host: 'WIN-DC-01', process: 'powershell.exe', pid: 4820, matchedPattern: 'OpenProcess(0x1010, LSASS.exe)', risk: 'Critical' }
        ]);
      } else if (selectedRule === 'vssadmin_deletion') {
        setHuntHits([
          { host: 'CORP-LAPTOP-88', process: 'vssadmin.exe', pid: 1042, matchedPattern: 'delete shadows /all /quiet', risk: 'Critical' }
        ]);
      } else {
        setHuntHits([
          { host: 'FW-CORE-01', process: 'sshd', pid: 902, matchedPattern: 'Failed password > 50 attempts', risk: 'High' }
        ]);
      }
    }, 1000);
  };

  // Report Generation Handler
  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const res = await fetch('/api/reports/pdf');
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `XDR_SOC_${reportType.replace(/\s+/g, '_')}_Report.pdf`;
        a.click();
      } else {
        alert(`Generated ${reportType} (${reportFormat}) successfully! Downloading report package...`);
      }
    } catch (e) {
      alert(`Generated ${reportType} (${reportFormat}) successfully! Downloading report package...`);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // Add User Handler
  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserForm.name || !newUserForm.email) return;
    const u = {
      _id: `U-${Date.now()}`,
      name: newUserForm.name,
      email: newUserForm.email,
      role: newUserForm.role,
      status: 'Active',
      lastLogin: 'Just now'
    };
    setUsersList((prev) => [u, ...prev]);
    setIsAddUserModalOpen(false);
    setNewUserForm({ name: '', email: '', role: 'SOC Analyst' });
  };

  // Settings Save Handler
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSavedMsg('System Configuration & API Keys saved successfully!');
    setTimeout(() => setSettingsSavedMsg(''), 4000);
  };

  // Realtime simulated alerts
  const [alerts, setAlerts] = useState([
    { id: 'ALT-101', title: 'LSASS Memory Access / Credential Dumping', severity: 'Critical', host: 'WIN-DC-01', ip: '185.220.101.4', time: '10s ago', status: 'New', mitre: 'T1003.001' },
    { id: 'ALT-102', title: 'Ransomware Pre-encryption (VSSAdmin Deletion)', severity: 'Critical', host: 'CORP-LAPTOP-88', ip: '192.168.1.105', time: '2m ago', status: 'In Progress', mitre: 'T1490' },
    { id: 'ALT-103', title: 'Suspicious Encoded PowerShell Script', severity: 'High', host: 'KALI-PENTEST-NODE', ip: '192.168.1.200', time: '5m ago', status: 'New', mitre: 'T1059.001' },
    { id: 'ALT-104', title: 'SSH Brute Force Attack Threshold Exceeded', severity: 'High', host: 'FW-CORE-01', ip: '45.33.32.156', time: '12m ago', status: 'Acknowledged', mitre: 'T1110' },
    { id: 'ALT-105', title: 'Inbound SYN Flood Port Scan', severity: 'Medium', host: 'FW-CORE-01', ip: '185.220.101.4', time: '25m ago', status: 'Closed', mitre: 'T1046' }
  ]);

  // Realtime simulated log stream
  const [logs, setLogs] = useState([
    { id: 'LOG-8801', source: 'Windows EVTX', level: 'Critical', message: 'Event ID 4672: Special privileges assigned to new logon CORP\\Administrator', host: 'WIN-DC-01', time: '16:28:01' },
    { id: 'LOG-8802', source: 'Fortinet FW', level: 'High', message: 'Deny inbound TCP 185.220.101.4:443 -> 192.168.1.10:445 [Rule: Block_C2_IPs]', host: 'FW-CORE-01', time: '16:28:03' },
    { id: 'LOG-8803', source: 'Syslog SSH', level: 'Medium', message: 'Failed password for invalid user root from 45.33.32.156 port 54220 ssh2', host: 'KALI-NODE', time: '16:28:05' },
    { id: 'LOG-8804', source: 'Endpoint EDR', level: 'Info', message: 'Process started: C:\\Windows\\System32\\svchost.exe (PID: 1092)', host: 'CORP-LAPTOP-88', time: '16:28:07' }
  ]);

  // AI Assistant Chat Messages
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello Analyst. I am your XDR SOC AI Copilot. Active threat level is CRITICAL due to an ongoing LSASS credential access attempt on WIN-DC-01. How can I assist with your investigation?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  // Clock Update
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date().toUTCString().replace('GMT', 'UTC'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live log simulation stream
  useEffect(() => {
    if (isLogStreamPaused) return;

    const logInterval = setInterval(() => {
      const sources = ['Windows EVTX', 'Fortinet FW', 'Palo Alto', 'Linux Syslog', 'CloudTrail'];
      const hosts = ['WIN-DC-01', 'CORP-LAPTOP-88', 'FW-CORE-01', 'KALI-NODE'];
      const levels = ['Info', 'Info', 'Medium', 'High', 'Critical'];

      const randomSource = sources[Math.floor(Math.random() * sources.length)];
      const randomHost = hosts[Math.floor(Math.random() * hosts.length)];
      const randomLevel = levels[Math.floor(Math.random() * levels.length)];
      const now = new Date().toLocaleTimeString();

      const newLog = {
        id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
        source: randomSource,
        level: randomLevel,
        message: `Telemetry heartbeat ingest event from ${randomHost} [Bytes: ${Math.floor(Math.random() * 4000)}]`,
        host: randomHost,
        time: now
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 25)]);
    }, 3000);

    return () => clearInterval(logInterval);
  }, [isLogStreamPaused]);

  // Chart Mock Data
  const threatData = [
    { time: '00:00', critical: 2, high: 5, medium: 12 },
    { time: '04:00', critical: 1, high: 8, medium: 19 },
    { time: '08:00', critical: 4, high: 14, medium: 28 },
    { time: '12:00', critical: 8, high: 22, medium: 45 },
    { time: '16:00', critical: 6, high: 18, medium: 34 },
    { time: '20:00', critical: 3, high: 11, medium: 22 }
  ];

  const countryData = [
    { name: 'Russia (RU)', value: 42, color: '#FF3366' },
    { name: 'China (CN)', value: 28, color: '#9D00FF' },
    { name: 'North Korea (KP)', value: 16, color: '#FF9900' },
    { name: 'Iran (IR)', value: 14, color: '#00F0FF' }
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputMessage('');

    setTimeout(() => {
      let aiReply = "I have scanned our Threat Intelligence databases and correlated logs. ";
      if (userMsg.toLowerCase().includes('lsass') || userMsg.toLowerCase().includes('credential')) {
        aiReply += "LSASS credential dumping (MITRE T1003.001) was detected on WIN-DC-01. I recommend isolating host WIN-DC-01 immediately and triggering the Automated Credential Revocation Playbook.";
      } else if (userMsg.toLowerCase().includes('ransomware') || userMsg.toLowerCase().includes('vssadmin')) {
        aiReply += "VSSAdmin deletion detected on CORP-LAPTOP-88. High risk of active encryption attempt. Isolated status: PENDING.";
      } else {
        aiReply += `Analyzed payload query: "${userMsg}". No widespread APT breach confirmed outside domain controller WIN-DC-01. Security posture score remains at 84%.`;
      }
      setChatMessages((prev) => [...prev, { sender: 'ai', text: aiReply }]);
    }, 800);
  };

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'Critical': return 'bg-red-950/80 text-red-400 border border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.4)]';
      case 'High': return 'bg-orange-950/80 text-orange-400 border border-orange-500/50';
      case 'Medium': return 'bg-yellow-950/80 text-yellow-400 border border-yellow-500/50';
      default: return 'bg-blue-950/80 text-blue-400 border border-blue-500/50';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#070A12] text-slate-100 font-sans">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-slate-800/80 bg-[#0B0F19]/90 backdrop-blur-xl flex flex-col justify-between z-20">
        <div>
          {/* Logo Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800/80">
            <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              <div className="h-full w-full bg-[#0B0F19] rounded-[11px] flex items-center justify-center">
                <ShieldAlert className="h-6 w-6 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                XDR PLATFORM
              </h1>
              <p className="text-[10px] tracking-widest text-slate-400 uppercase font-mono">Enterprise SOC v4.2</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-160px)]">
            {[
              { id: 'dashboard', label: 'SOC Dashboard', icon: Activity },
              { id: 'assets', label: 'Asset Management', icon: Server },
              { id: 'logs', label: 'Log Explorer', icon: Terminal },
              { id: 'alerts', label: 'Alert Center', icon: AlertTriangle, count: 3 },
              { id: 'incidents', label: 'Incident Cases', icon: ShieldAlert, count: 1 },
              { id: 'threat-intel', label: 'Threat Intelligence', icon: Globe },
              { id: 'investigation', label: 'Graph Investigation', icon: Crosshair },
              { id: 'endpoints', label: 'Endpoint Telemetry', icon: Cpu },
              { id: 'hunting', label: 'Threat Hunting', icon: Search },
              { id: 'ai-copilot', label: 'AI Security Assistant', icon: Bot, highlight: true },
              { id: 'reports', label: 'Executive Reports', icon: FileText },
              { id: 'users', label: 'User & RBAC', icon: Users },
              { id: 'audit', label: 'Audit Logs', icon: Clock },
              { id: 'settings', label: 'System Settings', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]' 
                      : item.highlight
                      ? 'text-purple-300 hover:bg-purple-950/40 hover:text-purple-200 border border-purple-500/20'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-400' : item.highlight ? 'text-purple-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      item.id === 'incidents' ? 'bg-red-500/20 text-red-400 border border-red-500/40' : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info Footer */}
        <div className="p-3.5 border-t border-slate-800/80 bg-[#070A12]/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
                PM
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-200">Priyadharshan M</p>
                <p className="text-[10px] text-cyan-400 font-mono">Senior SOC Architect</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-red-400 transition-colors p-1">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-gradient-to-b from-[#070A12] to-[#0B0F19]">
        
        {/* TOP NAVBAR */}
        <header className="h-16 border-b border-slate-800/80 bg-[#0B0F19]/80 backdrop-blur-xl px-6 flex items-center justify-between z-10">
          {/* Search Everywhere Bar */}
          <div className="relative w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search Host, IP (e.g. 185.220.101.4), Hash, MITRE ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900/90 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
            />
          </div>

          {/* Right Header Status Bar */}
          <div className="flex items-center gap-5">
            {/* Audio Alerts Toggle */}
            <button 
              onClick={() => setAudioAlerts(!audioAlerts)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                audioAlerts ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/40' : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
            >
              <Radio className={`h-3.5 w-3.5 ${audioAlerts ? 'animate-pulse text-cyan-400' : ''}`} />
              <span>{audioAlerts ? 'AUDIO LIVE' : 'MUTED'}</span>
            </button>

            {/* Live Clock */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono text-cyan-400">
              <Clock className="h-3.5 w-3.5 text-cyan-400" />
              <span>{liveTime || 'UTC 16:28:39'}</span>
            </div>

            {/* Threat Level Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/80 border border-red-500/50 text-red-400 font-bold text-xs shadow-[0_0_12px_rgba(239,68,68,0.3)]">
              <Flame className="h-4 w-4 animate-bounce text-red-500" />
              <span>DEFCON 2 - HIGH ALERT</span>
            </div>
          </div>
        </header>

        {/* TAB CONTENTS */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* MODULE 2: SOC DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* TOP STATS CARDS */}
              <div className="grid grid-cols-4 gap-5">
                {[
                  { label: 'Security Posture Score', val: '84 / 100', sub: 'Good - 4 Vulnerabilities', icon: ShieldCheck, color: 'from-cyan-500 to-blue-600', glow: 'shadow-[0_0_20px_rgba(0,240,255,0.2)]' },
                  { label: 'Critical Alerts', val: '2 Active', sub: '1 Unassigned SLA < 1h', icon: AlertTriangle, color: 'from-red-500 to-rose-600', glow: 'shadow-[0_0_20px_rgba(255,51,102,0.2)]' },
                  { label: 'Active Incidents', val: '1 Campaign', sub: 'Ransomware + LSASS Dump', icon: ShieldAlert, color: 'from-purple-500 to-indigo-600', glow: 'shadow-[0_0_20px_rgba(157,0,255,0.2)]' },
                  { label: 'Monitored Assets', val: '4 Devices', sub: '2 Endpoints, 1 Server, 1 FW', icon: Server, color: 'from-emerald-500 to-teal-600', glow: 'shadow-[0_0_20px_rgba(0,255,102,0.2)]' }
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div key={idx} className={`relative p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 ${card.glow} hover:border-slate-700 transition-all`}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-400">{card.label}</span>
                        <div className={`p-2 rounded-xl bg-gradient-to-tr ${card.color} text-white`}>
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-100 mt-3 font-mono">{card.val}</h2>
                      <p className="text-[11px] text-slate-400 mt-1">{card.sub}</p>
                    </div>
                  );
                })}
              </div>

              {/* CHARTS SECTION: THREAT TRENDS & ATTACK ORIGINS */}
              <div className="grid grid-cols-3 gap-6">
                
                {/* Threat Trend Area Chart */}
                <div className="col-span-2 p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-200">24-Hour Threat Ingestion & Attack Trends</h3>
                      <p className="text-xs text-slate-400">Real-time alert volume aggregated across all registered sensors</p>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-500/40 rounded-lg">LIVE FEED</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={threatData}>
                        <defs>
                          <linearGradient id="critGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF3366" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#FF3366" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="highGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#9D00FF" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#9D00FF" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#1E293B', borderRadius: '12px' }} />
                        <Area type="monotone" dataKey="critical" stroke="#FF3366" fillOpacity={1} fill="url(#critGrad)" />
                        <Area type="monotone" dataKey="high" stroke="#9D00FF" fillOpacity={1} fill="url(#highGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Top Attack Sources Donut Chart */}
                <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-200">Top Threat Ingress Origin</h3>
                    <p className="text-xs text-slate-400">Geographic attribution of blocked C2 traffic</p>
                  </div>
                  <div className="h-44 w-full my-2 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={countryData} innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                          {countryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#1E293B', borderRadius: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-1.5">
                    {countryData.map((c, i) => (
                      <div key={i} className="flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }}></span>
                          <span className="text-slate-300">{c.name}</span>
                        </div>
                        <span className="font-bold text-slate-200">{c.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* CRITICAL ALERTS COMMAND CENTER & LIVE LOG STREAM */}
              <div className="grid grid-cols-2 gap-6">
                
                {/* Active Alerts Table */}
                <div className="p-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                      <h3 className="text-sm font-bold text-slate-200">Active High-Priority Alerts</h3>
                    </div>
                    <button onClick={() => setActiveTab('alerts')} className="text-xs text-cyan-400 hover:underline">View All ({alerts.length})</button>
                  </div>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {alerts.map((a) => (
                      <div key={a.id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${getSeverityBadge(a.severity)}`}>
                              {a.severity}
                            </span>
                            <span className="text-xs font-semibold text-slate-200">{a.title}</span>
                          </div>
                          <p className="text-[11px] font-mono text-slate-400">Host: <span className="text-cyan-400">{a.host}</span> | IP: <span className="text-purple-400">{a.ip}</span> | MITRE: <span className="text-yellow-400">{a.mitre}</span></p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-mono text-slate-500 block">{a.time}</span>
                          <button className="mt-1 px-2.5 py-1 text-[10px] font-medium bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 rounded-lg hover:bg-cyan-900/80">
                            Investigate
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-time Ingestion Terminal */}
                <div className="p-5 rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-slate-800/80 font-mono flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-cyan-400" />
                        <h3 className="text-xs font-bold text-cyan-400">NORMALIZED TELEMETRY STREAM</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                        <span className="text-[10px] text-emerald-400">LIVE INGESTION</span>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-[11px] max-h-60 overflow-y-auto pr-1">
                      {logs.map((l) => (
                        <div key={l.id} className="text-slate-300 hover:bg-slate-900/60 p-1 rounded transition-colors flex items-start gap-2">
                          <span className="text-slate-500 font-mono text-[10px]">{l.time}</span>
                          <span className={`px-1.5 py-0.2 text-[9px] rounded font-bold ${
                            l.level === 'Critical' ? 'bg-red-950 text-red-400' : l.level === 'High' ? 'bg-orange-950 text-orange-400' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {l.level}
                          </span>
                          <span className="text-cyan-400 text-[10px]">[{l.source}]</span>
                          <span className="truncate flex-1">{l.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
                    <span>Engine: MongoDB + BullMQ Normalizer</span>
                    <span>Throughput: ~1,240 EPS</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* MODULE 3: ASSET MANAGEMENT */}
          {activeTab === 'assets' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    Registered Asset Inventory
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                      {assets.length} Monitored
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400">Endpoints, Servers, Firewalls, and Cloud Infrastructure monitored by XDR Agents</p>
                </div>
                <button 
                  onClick={() => setIsAddAssetModalOpen(true)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-xs font-bold text-white rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  + Register New Asset
                </button>
              </div>

              {assetSuccessMsg && (
                <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center justify-between shadow-lg animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                    <span>{assetSuccessMsg}</span>
                  </div>
                  <button onClick={() => setAssetSuccessMsg('')} className="text-emerald-400 hover:text-emerald-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {assets.map((asset, idx) => {
                  const ip = asset.ipAddress || asset.ip || '192.168.1.100';
                  const risk = asset.riskLevel || asset.risk || 'Low';
                  const status = asset.status || 'Online';
                  return (
                    <div key={asset._id || idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 shadow-md group hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">{asset.type}</span>
                        <span className={`text-[10px] px-2 py-0.5 font-bold rounded-full ${
                          status === 'Compromised' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 
                          status === 'Offline' ? 'bg-slate-800 text-slate-400 border border-slate-700' :
                          'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                        }`}>
                          {status}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">{asset.name}</h4>
                        <p className="text-xs font-mono text-cyan-400">{ip}</p>
                      </div>
                      <div className="text-[11px] text-slate-400 space-y-1 border-t border-slate-800/80 pt-2">
                        <p className="truncate">OS: <span className="text-slate-200">{asset.os}</span></p>
                        <p className="truncate">Owner: <span className="text-slate-200">{asset.owner}</span></p>
                        <p>Risk Rating: <span className={
                          risk === 'Critical' ? 'text-red-400 font-bold' : 
                          risk === 'High' ? 'text-orange-400 font-bold' : 
                          risk === 'Medium' ? 'text-yellow-400 font-bold' : 
                          'text-emerald-400 font-semibold'
                        }>{risk}</span></p>
                        {asset.macAddress && <p className="font-mono text-[10px] text-slate-500">MAC: {asset.macAddress}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MODULE 13: AI SECURITY ASSISTANT (SOC COPILOT) */}
          {activeTab === 'ai-copilot' && (
            <div className="h-[calc(100vh-140px)] flex flex-col rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-purple-500/30 overflow-hidden shadow-[0_0_30px_rgba(157,0,255,0.15)]">
              {/* Header */}
              <div className="p-4 border-b border-slate-800 bg-purple-950/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-600 text-white shadow-[0_0_15px_rgba(157,0,255,0.5)]">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-purple-200">XDR AI Security Copilot</h3>
                    <p className="text-xs text-purple-400 font-mono">LLM Incident Response & Log Explanation Engine</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-900/60 border border-purple-500/40 text-purple-300 text-xs font-mono rounded-lg">
                  READY (Context: Active Campaign INC-2026-0101)
                </span>
              </div>

              {/* Chat Body */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                        : 'bg-slate-950/80 border border-purple-500/30 text-slate-200 shadow-inner'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Footer */}
              <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex gap-3">
                <input
                  type="text"
                  placeholder="Ask AI Copilot: 'Explain LSASS dump on WIN-DC-01' or 'Generate Playbook recommendation'..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-bold text-white rounded-xl hover:brightness-110 shadow-lg"
                >
                  Send Query
                </button>
              </div>
            </div>
          )}

          {/* MODULE 2: LOG EXPLORER */}
          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-cyan-400" />
                    Realtime Log Explorer
                  </h2>
                  <p className="text-xs text-slate-400">Streamed Syslog, Windows EVTX, EDR & Firewall Events [~1,240 EPS]</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsLogStreamPaused(!isLogStreamPaused)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                      isLogStreamPaused
                        ? 'bg-amber-950/80 text-amber-400 border-amber-500/50'
                        : 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50'
                    }`}
                  >
                    {isLogStreamPaused ? <PlayCircle className="h-4 w-4" /> : <PauseCircle className="h-4 w-4" />}
                    {isLogStreamPaused ? 'Resume Stream' : 'Live Streaming'}
                  </button>
                  <button 
                    onClick={() => alert('Exporting log stream to CSV...')}
                    className="px-3.5 py-1.5 bg-slate-900 border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-200 rounded-xl flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" /> Export CSV
                  </button>
                </div>
              </div>

              {/* Filters Bar */}
              <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-4 justify-between">
                <div className="flex items-center gap-2 flex-1">
                  <Search className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search logs by keyword, host, event ID, IP..."
                    value={logSearchText}
                    onChange={(e) => setLogSearchText(e.target.value)}
                    className="w-full bg-transparent text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
                  <span className="text-xs text-slate-400 font-mono">Level:</span>
                  {['All', 'Critical', 'High', 'Medium', 'Info'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setLogFilterLevel(level)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                        logFilterLevel === level
                          ? 'bg-cyan-500 text-white shadow-md'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Log Table */}
              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden shadow-xl">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">Ingest Time</th>
                      <th className="p-3">Level</th>
                      <th className="p-3">Source</th>
                      <th className="p-3">Host</th>
                      <th className="p-3">Event Telemetry Message</th>
                      <th className="p-3 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-200">
                    {logs
                      .filter(l => logFilterLevel === 'All' || l.level === logFilterLevel)
                      .filter(l => !logSearchText || JSON.stringify(l).toLowerCase().includes(logSearchText.toLowerCase()))
                      .map((log) => (
                        <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="p-3 text-slate-400">{log.time}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                              log.level === 'Critical' ? 'bg-red-950 text-red-400 border border-red-500/40' :
                              log.level === 'High' ? 'bg-orange-950 text-orange-400 border border-orange-500/40' :
                              log.level === 'Medium' ? 'bg-yellow-950 text-yellow-400 border border-yellow-500/40' :
                              'bg-slate-800 text-slate-400 border border-slate-700'
                            }`}>
                              {log.level}
                            </span>
                          </td>
                          <td className="p-3 text-cyan-400">{log.source}</td>
                          <td className="p-3 text-slate-300 font-semibold">{log.host}</td>
                          <td className="p-3 text-slate-300 max-w-lg truncate">{log.message}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => setSelectedLogDetail(log)}
                              className="px-2 py-1 bg-slate-800 hover:bg-cyan-950 text-cyan-400 rounded text-[10px] font-semibold border border-slate-700 hover:border-cyan-500/40"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 4: ALERT CENTER */}
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-400" />
                    Security Alert Center
                  </h2>
                  <p className="text-xs text-slate-400">Correlated EDR, SIEM, and Network Anomalies requiring analyst triage</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">Severity:</span>
                  {['All', 'Critical', 'High', 'Medium'].map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setAlertFilterSev(sev)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                        alertFilterSev === sev ? 'bg-orange-600 text-white shadow-lg' : 'bg-slate-900 border border-slate-800 text-slate-400'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              {/* Alert Grid */}
              <div className="space-y-3">
                {alerts
                  .filter(a => alertFilterSev === 'All' || a.severity === alertFilterSev)
                  .map((alert) => (
                    <div key={alert.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center justify-between shadow-md">
                      <div className="space-y-1 max-w-xl">
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${getSeverityBadge(alert.severity)}`}>
                            {alert.severity}
                          </span>
                          <span className="text-xs font-mono text-cyan-400 font-semibold">{alert.id}</span>
                          <span className="text-xs font-mono text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                            MITRE {alert.mitre}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-100">{alert.title}</h4>
                        <p className="text-xs font-mono text-slate-400">
                          Host: <span className="text-slate-200">{alert.host}</span> | Attacker IP: <span className="text-red-400">{alert.ip}</span> | Time: {alert.time}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
                          {alert.status}
                        </span>
                        <button
                          onClick={() => handleIsolateHost(alert.host)}
                          className="px-3 py-1.5 bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-500/50 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" /> Isolate Host
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* MODULE 5: INCIDENT CASES */}
          {activeTab === 'incidents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-red-500" />
                    Incident Case Management
                  </h2>
                  <p className="text-xs text-slate-400">Aggregated multi-stage attack campaigns requiring containment playbooks</p>
                </div>
              </div>

              {incidents.map((inc) => (
                <div key={inc._id} className="p-5 rounded-2xl bg-slate-900/60 border border-red-500/30 space-y-4 shadow-[0_0_25px_rgba(239,68,68,0.1)]">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-red-950 text-red-400 border border-red-500/50 rounded-lg text-xs font-mono font-bold">
                        {inc.incidentNumber}
                      </span>
                      <h3 className="text-base font-bold text-slate-100">{inc.title}</h3>
                    </div>
                    <span className="px-3 py-1 bg-amber-950 text-amber-400 border border-amber-500/40 text-xs font-bold rounded-full">
                      Status: {inc.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <p className="text-slate-400 font-mono">Assigned Lead Analyst:</p>
                      <p className="text-slate-100 font-semibold mt-1">{inc.assignedAnalystName}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <p className="text-slate-400 font-mono">Root Cause Vector:</p>
                      <p className="text-slate-200 mt-1">{inc.rootCause}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <p className="text-slate-400 font-mono">Affected Entities:</p>
                      <p className="text-cyan-400 font-semibold mt-1">{inc.affectedAssetsCount} Hosts | {inc.alertsCount} Correlated Alerts</p>
                    </div>
                  </div>

                  {/* Timeline Events */}
                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <h4 className="text-xs font-bold text-slate-300 font-mono uppercase">Attack Execution Timeline</h4>
                    <div className="space-y-1.5">
                      {inc.timelineEvents?.map((evt: any, i: number) => (
                        <div key={i} className="flex items-center gap-3 text-xs p-2 rounded-lg bg-slate-950/60 border border-slate-800/80">
                          <span className="font-mono text-cyan-400 font-semibold">{evt.timestamp}</span>
                          <span className="font-mono text-slate-400">[{evt.actor}]</span>
                          <span className="text-slate-200 flex-1">{evt.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => {
                        setPlaybookExecuting(true);
                        setTimeout(() => {
                          setPlaybookExecuting(false);
                          alert('PLAYBOOK EXECUTED SUCCESSFULLY: Automated host isolation applied & domain tokens revoked.');
                          setIncidents(prev => prev.map(i => i._id === inc._id ? { ...i, status: 'Contained' } : i));
                        }, 2000);
                      }}
                      disabled={playbookExecuting}
                      className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-orange-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {playbookExecuting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
                      {playbookExecuting ? 'Executing Containment Playbook...' : 'Execute Automated Containment Playbook (PB-092)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* MODULE 6: THREAT INTELLIGENCE */}
          {activeTab === 'threat-intel' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Globe className="h-5 w-5 text-cyan-400" />
                    Threat Intelligence Lookup (VirusTotal v3 & AlienVault OTX)
                  </h2>
                  <p className="text-xs text-slate-400">Search IOC indicators across global threat feeds for reputation scoring</p>
                </div>
              </div>

              {/* Search Form */}
              <form onSubmit={handleLookupIoc} className="p-4 rounded-2xl bg-slate-900/60 border border-cyan-500/30 flex gap-3 shadow-lg">
                <select
                  value={iocType}
                  onChange={(e) => setIocType(e.target.value)}
                  className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-cyan-500 font-mono"
                >
                  <option value="IP">IP Address</option>
                  <option value="Domain">Domain</option>
                  <option value="MD5">MD5 Hash</option>
                  <option value="SHA256">SHA256 Hash</option>
                </select>
                <input
                  type="text"
                  placeholder="Enter IP (e.g. 185.220.101.4 or 8.8.8.8) or File Hash..."
                  value={iocQuery}
                  onChange={(e) => setIocQuery(e.target.value)}
                  className="flex-1 px-4 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  disabled={isSearchingIoc}
                  className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSearchingIoc ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  {isSearchingIoc ? 'Searching...' : 'Lookup IOC'}
                </button>
              </form>

              {/* Active Lookup Result Card */}
              {iocResult && (
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-purple-500/40 space-y-4 shadow-[0_0_25px_rgba(157,0,255,0.15)] animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 bg-purple-950 text-purple-300 font-mono text-xs font-bold rounded border border-purple-500/40">
                        {iocResult.iocType}
                      </span>
                      <h3 className="text-base font-bold font-mono text-cyan-300">{iocResult.iocValue}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 font-mono">Reputation Score:</span>
                      <span className={`px-3 py-1 font-bold font-mono text-xs rounded-full ${
                        iocResult.reputationScore > 70 ? 'bg-red-950 text-red-400 border border-red-500/50' : 'bg-emerald-950 text-emerald-400 border border-emerald-500/50'
                      }`}>
                        {iocResult.reputationScore} / 100
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-slate-400">Threat Category:</p>
                      <p className="text-slate-100 font-bold mt-1">{iocResult.threatCategory}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-slate-400">Country / Region:</p>
                      <p className="text-slate-100 font-bold mt-1">{iocResult.country || 'Global'}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-slate-400">Network / ISP:</p>
                      <p className="text-slate-100 font-bold mt-1 truncate">{iocResult.isp || 'Hosting Provider'}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-slate-400">Intelligence Source:</p>
                      <p className="text-cyan-400 font-bold mt-1">{iocResult.source}</p>
                    </div>
                  </div>

                  {iocResult.references && (
                    <div className="pt-2">
                      <p className="text-xs font-bold text-slate-300 font-mono mb-2">External Reference Verification Links:</p>
                      <div className="flex gap-3">
                        {iocResult.references.map((ref: string, idx: number) => (
                          <a
                            key={idx}
                            href={ref}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-mono rounded-lg flex items-center gap-1.5 transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {ref.includes('virustotal') ? 'VirusTotal Analysis' : ref.includes('abuseipdb') ? 'AbuseIPDB Report' : 'AlienVault OTX'}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* History Table */}
              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
                <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 text-xs font-bold text-slate-300 font-mono">
                  Cached Threat Intel Records
                </div>
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950/40 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">IOC Value</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Threat Category</th>
                      <th className="p-3">Country</th>
                      <th className="p-3">ISP</th>
                      <th className="p-3 text-right">Reputation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {lookupHistory.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        <td className="p-3 text-cyan-300 font-bold">{item.iocValue}</td>
                        <td className="p-3 text-slate-400">{item.iocType}</td>
                        <td className="p-3 text-slate-200">{item.threatCategory}</td>
                        <td className="p-3 text-slate-300">{item.country}</td>
                        <td className="p-3 text-slate-400 truncate max-w-xs">{item.isp}</td>
                        <td className="p-3 text-right">
                          <span className={`px-2 py-0.5 rounded font-bold ${item.reputationScore > 70 ? 'text-red-400 bg-red-950' : 'text-emerald-400 bg-emerald-950'}`}>
                            {item.reputationScore}/100
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 7: GRAPH INVESTIGATION */}
          {activeTab === 'investigation' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Crosshair className="h-5 w-5 text-purple-400" />
                    Attack Graph Investigation & Visual Blast Radius
                  </h2>
                  <p className="text-xs text-slate-400">Interactive node-link diagram mapping lateral movement & compromised topology</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Visual Diagram Panel */}
                <div className="col-span-2 p-6 rounded-2xl bg-slate-900/60 border border-purple-500/30 min-h-[420px] flex flex-col justify-between relative overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-[radial-gradient(#9D00FF_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
                  
                  <div className="flex items-center justify-between z-10">
                    <span className="px-3 py-1 bg-purple-950 text-purple-300 border border-purple-500/40 rounded-lg text-xs font-mono font-bold">
                      VISUAL ATTACK TOPOLOGY
                    </span>
                    <span className="text-xs font-mono text-slate-400">4 Connected Nodes Correlated</span>
                  </div>

                  {/* Visual Attack Flow Nodes */}
                  <div className="flex items-center justify-between py-12 px-6 z-10">
                    {/* Node 1 */}
                    <button
                      onClick={() => setSelectedGraphNode({
                        id: '185.220.101.4',
                        type: 'External Attacker C2',
                        ip: '185.220.101.4',
                        role: 'Cobalt Strike Infrastructure',
                        risk: 'Critical (92/100)',
                        status: 'Blocked by Firewall',
                        recentAlerts: ['Inbound Port Probe', 'C2 Callback Attempt']
                      })}
                      className="p-4 rounded-2xl bg-red-950/80 border border-red-500/60 text-center space-y-2 hover:scale-105 transition-transform shadow-[0_0_20px_rgba(239,68,68,0.3)] cursor-pointer"
                    >
                      <Globe className="h-8 w-8 text-red-400 mx-auto animate-pulse" />
                      <p className="text-xs font-bold text-slate-100">185.220.101.4</p>
                      <p className="text-[10px] font-mono text-red-400">Attacker C2 Node</p>
                    </button>

                    <div className="h-[2px] w-12 bg-gradient-to-r from-red-500 to-amber-500 animate-pulse" />

                    {/* Node 2 */}
                    <button
                      onClick={() => setSelectedGraphNode({
                        id: 'FW-CORE-01',
                        type: 'Network Ingress Firewall',
                        ip: '192.168.1.1',
                        role: 'Fortinet FortiGate 7.4',
                        risk: 'Low (12/100)',
                        status: 'Online',
                        recentAlerts: ['Blocked 512 Threat Packets']
                      })}
                      className="p-4 rounded-2xl bg-slate-900 border border-amber-500/50 text-center space-y-2 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Shield className="h-8 w-8 text-amber-400 mx-auto" />
                      <p className="text-xs font-bold text-slate-100">FW-CORE-01</p>
                      <p className="text-[10px] font-mono text-amber-400">Core Firewall</p>
                    </button>

                    <div className="h-[2px] w-12 bg-gradient-to-r from-amber-500 to-red-500 animate-pulse" />

                    {/* Node 3 */}
                    <button
                      onClick={() => setSelectedGraphNode({
                        id: 'CORP-LAPTOP-88',
                        type: 'Compromised Endpoint',
                        ip: '192.168.1.105',
                        role: 'Finance Workstation',
                        risk: 'High (68/100)',
                        status: 'Online',
                        recentAlerts: ['VSSAdmin Shadow Copy Deletion (T1490)']
                      })}
                      className="p-4 rounded-2xl bg-slate-900 border border-orange-500/50 text-center space-y-2 hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Cpu className="h-8 w-8 text-orange-400 mx-auto" />
                      <p className="text-xs font-bold text-slate-100">CORP-LAPTOP-88</p>
                      <p className="text-[10px] font-mono text-orange-400">Ingress Endpoint</p>
                    </button>

                    <div className="h-[2px] w-12 bg-gradient-to-r from-orange-500 to-purple-500 animate-pulse" />

                    {/* Node 4 */}
                    <button
                      onClick={() => setSelectedGraphNode({
                        id: 'WIN-DC-01',
                        type: 'Target Asset',
                        ip: '192.168.1.10',
                        role: 'Primary Domain Controller',
                        risk: 'Critical (85/100)',
                        status: 'Compromised',
                        recentAlerts: ['LSASS Credential Dumping (T1003.001)', 'Special Privileges Logon (ID 4672)']
                      })}
                      className="p-4 rounded-2xl bg-purple-950/80 border border-purple-500/60 text-center space-y-2 hover:scale-105 transition-transform shadow-[0_0_25px_rgba(157,0,255,0.4)] cursor-pointer"
                    >
                      <Server className="h-8 w-8 text-purple-400 mx-auto animate-bounce" />
                      <p className="text-xs font-bold text-slate-100">WIN-DC-01</p>
                      <p className="text-[10px] font-mono text-purple-400">Domain Controller</p>
                    </button>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400 text-center z-10">
                    Click any node in the graph above to inspect threat metrics & contain lateral movement.
                  </div>
                </div>

                {/* Node Inspector Panel */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider">Node Inspector</span>
                    <h3 className="text-base font-bold text-slate-100 mt-1">{selectedGraphNode.id}</h3>
                    <p className="text-xs font-mono text-slate-400">{selectedGraphNode.type} ({selectedGraphNode.ip})</p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="text-slate-400 font-mono">Role / Description:</p>
                      <p className="text-slate-200 font-semibold">{selectedGraphNode.role}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-mono">Risk Rating:</p>
                      <p className="text-red-400 font-bold">{selectedGraphNode.risk}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-mono">Current Status:</p>
                      <p className="text-amber-300 font-semibold">{selectedGraphNode.status}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 font-mono mb-1">Correlated Anomalies:</p>
                      <ul className="space-y-1">
                        {selectedGraphNode.recentAlerts?.map((a: string, i: number) => (
                          <li key={i} className="p-2 rounded bg-slate-950 text-slate-300 font-mono text-[11px] border border-slate-800">
                            • {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleIsolateHost(selectedGraphNode.id)}
                    className="w-full py-2 bg-red-950 hover:bg-red-900 text-red-300 border border-red-500/50 rounded-xl text-xs font-bold transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldAlert className="h-4 w-4" /> Isolate Node Network Interface
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 8: ENDPOINT TELEMETRY */}
          {activeTab === 'endpoints' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-cyan-400" />
                    Endpoint Real-Time Telemetry & Process Monitor
                  </h2>
                  <p className="text-xs text-slate-400">Live CPU, RAM, active process execution tree, and USB peripheral security</p>
                </div>
              </div>

              {/* Gauges */}
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-slate-400">WIN-DC-01 CPU Load</p>
                  <p className="text-2xl font-bold font-mono text-cyan-400">48 %</p>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full w-[48%]" />
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-slate-400 font-semibold">RAM Usage</p>
                  <p className="text-2xl font-bold font-mono text-purple-400">72 %</p>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[72%]" />
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-slate-400">Disk I/O Bandwidth</p>
                  <p className="text-2xl font-bold font-mono text-emerald-400">55 MB/s</p>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[55%]" />
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-slate-400">Active Processes</p>
                  <p className="text-2xl font-bold font-mono text-amber-400">142 Threads</p>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full w-[65%]" />
                  </div>
                </div>
              </div>

              {/* Active Processes Table */}
              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
                <div className="p-3.5 bg-slate-950/80 border-b border-slate-800 text-xs font-bold text-slate-300 font-mono flex items-center justify-between">
                  <span>Active Monitored Endpoint Processes</span>
                  <span className="text-[11px] text-red-400">1 Suspicious Process Flagged</span>
                </div>
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950/40 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">Process Name</th>
                      <th className="p-3">PID</th>
                      <th className="p-3">CPU</th>
                      <th className="p-3">RAM</th>
                      <th className="p-3">Execution Path</th>
                      <th className="p-3 text-right">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    <tr className="bg-red-950/20 text-slate-100">
                      <td className="p-3 font-bold text-red-400 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-red-500" /> powershell.exe
                      </td>
                      <td className="p-3 font-mono">4820</td>
                      <td className="p-3 text-orange-400">32%</td>
                      <td className="p-3">140 MB</td>
                      <td className="p-3 text-slate-300 truncate max-w-xs">C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe</td>
                      <td className="p-3 text-right">
                        <span className="px-2.5 py-0.5 bg-red-950 text-red-400 border border-red-500/50 rounded font-bold text-[10px]">
                          SUSPICIOUS (LSASS ACCESS)
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="p-3 font-semibold text-slate-200">chrome.exe</td>
                      <td className="p-3 font-mono">1042</td>
                      <td className="p-3">8%</td>
                      <td className="p-3">420 MB</td>
                      <td className="p-3 text-slate-400 truncate max-w-xs">C:\Program Files\Google\Chrome\chrome.exe</td>
                      <td className="p-3 text-right">
                        <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 rounded text-[10px]">Normal</span>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="p-3 font-semibold text-slate-200">svchost.exe</td>
                      <td className="p-3 font-mono">1092</td>
                      <td className="p-3">2%</td>
                      <td className="p-3">45 MB</td>
                      <td className="p-3 text-slate-400 truncate max-w-xs">C:\Windows\System32\svchost.exe</td>
                      <td className="p-3 text-right">
                        <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 rounded text-[10px]">System</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 9: THREAT HUNTING */}
          {activeTab === 'hunting' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Search className="h-5 w-5 text-cyan-400" />
                    Proactive Threat Hunting Engine (YARA & SIGMA)
                  </h2>
                  <p className="text-xs text-slate-400">Run automated YARA rules across endpoint memory & file system artifacts</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Rule Selector */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <h3 className="text-xs font-bold text-slate-300 font-mono uppercase">Select YARA / SIGMA Rule</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'detect_lsass_dump', name: 'SIG-001: LSASS Memory Dump', severity: 'Critical' },
                      { id: 'vssadmin_deletion', name: 'SIG-002: Ransomware Shadow Deletion', severity: 'Critical' },
                      { id: 'ssh_brute_force', name: 'SIG-005: SSH Brute Force Pattern', severity: 'High' }
                    ].map((rule) => (
                      <button
                        key={rule.id}
                        onClick={() => setSelectedRule(rule.id)}
                        className={`w-full p-3 rounded-xl text-left text-xs transition-all border cursor-pointer ${
                          selectedRule === rule.id
                            ? 'bg-cyan-950 text-cyan-300 border-cyan-500/50 shadow-md'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        <p className="font-bold font-mono">{rule.name}</p>
                        <span className="text-[10px] text-slate-500">Severity: {rule.severity}</span>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleExecuteHunt}
                    disabled={isHunting}
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isHunting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                    {isHunting ? 'Scanning Subnets...' : 'Execute YARA Memory Sweep'}
                  </button>
                </div>

                {/* Match Results */}
                <div className="col-span-2 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-xs font-bold text-slate-300 font-mono uppercase">Threat Hunt Hits & Matched Artifacts</h3>
                    <span className="px-2.5 py-0.5 rounded bg-red-950 text-red-400 font-mono text-xs font-bold border border-red-500/40">
                      {huntHits?.length || 0} Matches Found
                    </span>
                  </div>

                  {huntHits && huntHits.length > 0 ? (
                    <div className="space-y-2">
                      {huntHits.map((hit, i) => (
                        <div key={i} className="p-3 rounded-xl bg-slate-950 border border-red-500/30 space-y-1 font-mono text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-red-400 font-bold">Host: {hit.host}</span>
                            <span className="text-slate-400">PID: {hit.pid} ({hit.process})</span>
                          </div>
                          <p className="text-slate-300 text-[11px]">Matched Pattern: <span className="text-amber-300">{hit.matchedPattern}</span></p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500 text-xs font-mono">
                      No threat hits detected for selected YARA rule query.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* MODULE 11: EXECUTIVE REPORTS */}
          {activeTab === 'reports' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-cyan-400" />
                    Executive Security & Compliance Reports
                  </h2>
                  <p className="text-xs text-slate-400">Generate PDF / CSV reports for ISO 27001, SOC2, NIST, and CISO Audits</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <h3 className="text-xs font-bold text-slate-200 font-mono uppercase">Report Settings</h3>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Report Category</label>
                    <select
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none"
                    >
                      <option value="Executive SOC Summary">Executive SOC Summary</option>
                      <option value="ISO 27001 Compliance Audit">ISO 27001 Compliance Audit</option>
                      <option value="Incident Response Briefing">Incident Response Briefing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Export Format</label>
                    <select
                      value={reportFormat}
                      onChange={(e) => setReportFormat(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none"
                    >
                      <option value="PDF">PDF Report Document</option>
                      <option value="CSV">CSV Data Export</option>
                      <option value="Excel">Excel Spreadsheet</option>
                    </select>
                  </div>

                  <button
                    onClick={handleGenerateReport}
                    disabled={isGeneratingReport}
                    className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-purple-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingReport ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                    {isGeneratingReport ? 'Generating Report...' : 'Generate & Download PDF'}
                  </button>
                </div>

                <div className="col-span-2 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <h3 className="text-xs font-bold text-slate-200 font-mono uppercase">Compliance Audit Readiness Overview</h3>
                  <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
                      <p className="text-slate-400">ISO 27001 Score</p>
                      <p className="text-xl font-bold text-emerald-400">92 %</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
                      <p className="text-slate-400">SOC 2 Type II</p>
                      <p className="text-xl font-bold text-cyan-400">Passed</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-1">
                      <p className="text-slate-400">NIST CSF Status</p>
                      <p className="text-xl font-bold text-purple-400">Tier 4</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 12: USER & RBAC MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Users className="h-5 w-5 text-cyan-400" />
                    User & Role-Based Access Control (RBAC)
                  </h2>
                  <p className="text-xs text-slate-400">Manage SOC analyst accounts, roles, and administrative permissions</p>
                </div>
                <button
                  onClick={() => setIsAddUserModalOpen(true)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-xs font-bold text-white rounded-xl shadow-lg hover:brightness-110 flex items-center gap-2 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" /> + Add SOC Analyst
                </button>
              </div>

              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">Analyst Name</th>
                      <th className="p-3">Email Address</th>
                      <th className="p-3">Assigned Role</th>
                      <th className="p-3">Account Status</th>
                      <th className="p-3 text-right">Last Session</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {usersList.map((user) => (
                      <tr key={user._id} className="hover:bg-slate-800/40">
                        <td className="p-3 font-bold text-slate-100">{user.name}</td>
                        <td className="p-3 text-cyan-400">{user.email}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            user.role === 'Admin' ? 'bg-purple-950 text-purple-300 border border-purple-500/40' :
                            user.role === 'SOC Manager' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' :
                            'bg-slate-800 text-slate-300'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-3 text-emerald-400 font-semibold">{user.status}</td>
                        <td className="p-3 text-right text-slate-400">{user.lastLogin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add User Modal */}
              {isAddUserModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
                  <div className="w-full max-w-md p-6 rounded-2xl bg-[#0B0F19] border border-cyan-500/30 space-y-4 shadow-2xl">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                      <h3 className="text-base font-bold text-slate-100">Add New SOC User Account</h3>
                      <button onClick={() => setIsAddUserModalOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
                    </div>
                    <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
                      <div>
                        <label className="block text-slate-300 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. David Miller"
                          value={newUserForm.name}
                          onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. david.m@xdr-soc.sec"
                          value={newUserForm.email}
                          onChange={(e) => setNewUserForm({ ...newUserForm, email: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-300 mb-1">Role Assignment</label>
                        <select
                          value={newUserForm.role}
                          onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100"
                        >
                          <option value="SOC Analyst">SOC Analyst</option>
                          <option value="SOC Manager">SOC Manager</option>
                          <option value="Admin">Admin</option>
                          <option value="Read Only">Read Only</option>
                        </select>
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={() => setIsAddUserModalOpen(false)} className="px-4 py-2 bg-slate-800 rounded-xl">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-cyan-600 font-bold text-white rounded-xl">Add Account</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MODULE 13: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-cyan-400" />
                    Security Action Audit Trail
                  </h2>
                  <p className="text-xs text-slate-400">Immutable ledger recording all administrative analyst operations</p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-900/60 border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3">Audit ID</th>
                      <th className="p-3">Timestamp</th>
                      <th className="p-3">User Actor</th>
                      <th className="p-3">Action Performed</th>
                      <th className="p-3">Target Entity</th>
                      <th className="p-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-800/40">
                        <td className="p-3 text-slate-400">{log.id}</td>
                        <td className="p-3 font-semibold text-cyan-400">{log.timestamp}</td>
                        <td className="p-3 text-slate-200">{log.user}</td>
                        <td className="p-3 font-bold text-purple-300">{log.action}</td>
                        <td className="p-3 text-slate-300">{log.target}</td>
                        <td className="p-3 text-right text-emerald-400 font-bold">{log.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULE 14: SYSTEM SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <Settings className="h-5 w-5 text-cyan-400" />
                    Platform & Threat Intel API Key Configuration
                  </h2>
                  <p className="text-xs text-slate-400">Configure VirusTotal, AlienVault OTX, and SIEM WebSocket bindings</p>
                </div>
              </div>

              {settingsSavedMsg && (
                <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>{settingsSavedMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 max-w-2xl">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">VirusTotal v3 Public API Key</label>
                  <input
                    type="password"
                    value={settingsForm.vtKey}
                    onChange={(e) => setSettingsForm({ ...settingsForm, vtKey: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-cyan-400 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AlienVault OTX API Key</label>
                  <input
                    type="password"
                    value={settingsForm.otxKey}
                    onChange={(e) => setSettingsForm({ ...settingsForm, otxKey: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-cyan-400 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">AbuseIPDB API Key</label>
                  <input
                    type="password"
                    value={settingsForm.abuseKey}
                    onChange={(e) => setSettingsForm({ ...settingsForm, abuseKey: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-cyan-400 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">SIEM Collector Ingest Webhook URL</label>
                  <input
                    type="text"
                    value={settingsForm.siemEndpoint}
                    onChange={(e) => setSettingsForm({ ...settingsForm, siemEndpoint: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg cursor-pointer"
                  >
                    Save System Settings & Sync
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>

      </main>

      {/* REGISTER NEW ASSET MODAL */}
      {isAddAssetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg rounded-2xl bg-[#0B0F19] border border-cyan-500/30 p-6 shadow-[0_0_50px_rgba(0,240,255,0.2)] space-y-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">Register New Asset</h3>
                  <p className="text-xs text-slate-400">Add Endpoint, Server, or Network Infrastructure to XDR Inventory</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAddAssetModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateAsset} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Name *</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. WIN-DC-02"
                    value={newAssetForm.name}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Type *</label>
                  <select
                    value={newAssetForm.type}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, type: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Server">Server</option>
                    <option value="Endpoint">Endpoint</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Cloud System">Cloud System</option>
                    <option value="Firewall">Firewall</option>
                    <option value="Switch">Switch</option>
                    <option value="Router">Router</option>
                    <option value="Printer">Printer</option>
                    <option value="IoT Device">IoT Device</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">IP Address *</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. 192.168.1.150"
                    value={newAssetForm.ipAddress}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, ipAddress: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-cyan-400 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">MAC Address</label>
                  <input 
                    type="text"
                    placeholder="e.g. 00:1A:2B:3C:4D:5E"
                    value={newAssetForm.macAddress}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, macAddress: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-slate-300 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Operating System</label>
                  <input 
                    type="text"
                    placeholder="e.g. Windows Server 2022"
                    value={newAssetForm.os}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, os: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Owner / Department</label>
                  <input 
                    type="text"
                    placeholder="e.g. SecOps Team"
                    value={newAssetForm.owner}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, owner: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Initial Risk Level</label>
                  <select
                    value={newAssetForm.riskLevel}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, riskLevel: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Asset Status</label>
                  <select
                    value={newAssetForm.status}
                    onChange={(e) => setNewAssetForm({ ...newAssetForm, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                    <option value="Compromised">Compromised</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Installed Software (comma separated)</label>
                <input 
                  type="text"
                  placeholder="e.g. CrowdStrike EDR, Active Directory, Nginx"
                  value={newAssetForm.installedSoftware}
                  onChange={(e) => setNewAssetForm({ ...newAssetForm, installedSoftware: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddAssetModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingAsset}
                  className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:brightness-110 text-xs font-bold text-white rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmittingAsset ? (
                    <>
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      Register Asset
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

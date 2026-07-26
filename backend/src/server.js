const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch (e) {}

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const assetRoutes = require('./routes/assetRoutes');
const logRoutes = require('./routes/logRoutes');
const alertRoutes = require('./routes/alertRoutes');
const incidentRoutes = require('./routes/incidentRoutes');
const threatIntelRoutes = require('./routes/threatIntelRoutes');
const investigationRoutes = require('./routes/investigationRoutes');
const aiCopilotRoutes = require('./routes/aiCopilotRoutes');
const reportRoutes = require('./routes/reportRoutes');
const userRoutes = require('./routes/userRoutes');
const auditRoutes = require('./routes/auditRoutes');

const app = express();
const server = http.createServer(app);

const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE']
  }
});

app.set('io', io);

// Security Middleware
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  message: { message: 'Too many requests, please try again later.' }
});
app.use('/api', limiter);

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/threat-intel', threatIntelRoutes);
app.use('/api/investigation', investigationRoutes);
app.use('/api/ai-copilot', aiCopilotRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/users', userRoutes);
app.use('/api/audit', auditRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'XDR Threat Detection Platform Engine',
    timestamp: new Date(),
    mongoDb: mongoose.connection.readyState === 1 ? 'Connected' : 'Standalone Mode'
  });
});

// Socket.IO Connection Handler
io.on('connection', (socket) => {
  console.log(`[Socket.IO] Analyst Client Connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`[Socket.IO] Analyst Client Disconnected: ${socket.id}`);
  });
});

// Connect to MongoDB
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/xdr_threat_platform';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB Database');
  })
  .catch((err) => {
    console.warn('MongoDB connection warning:', err.message);
    console.log('Running backend with fallback memory engine mode...');
  });

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`  XDR THREAT DETECTION PLATFORM BACKEND ENGINE`);
  console.log(`  Running on: http://localhost:${PORT}`);
  console.log(`  WebSocket Server: Ready on port ${PORT}`);
  console.log(`======================================================\n`);
});

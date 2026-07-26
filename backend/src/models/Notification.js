const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  channel: { type: String, enum: ['Email', 'SMS', 'Slack', 'Discord', 'MS Teams', 'Telegram', 'Push', 'Browser'], default: 'Browser' },
  severity: { type: String, enum: ['Critical', 'High', 'Medium', 'Low', 'Info'], default: 'Info' },
  recipient: { type: String, default: 'All SOC Analysts' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);

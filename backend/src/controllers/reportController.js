const Report = require('../models/Report');

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.generateReport = async (req, res) => {
  try {
    const { title, reportType, format } = req.body;

    const newReport = new Report({
      title: title || `${reportType} Security Audit Report`,
      reportType: reportType || 'Executive',
      format: format || 'PDF',
      generatedBy: req.user ? req.user.name : 'SOC Lead',
      fileUrl: `/reports/download/xdr_report_${Date.now()}.${(format || 'pdf').toLowerCase()}`
    });

    await newReport.save();
    res.status(201).json(newReport);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/authenticate');

const authRoutes = require('./authRoutes');
const metaRoutes = require('./metaRoutes');
const customerRoutes = require('./customerRoutes');
const followupRoutes = require('./followupRoutes');
const communicationRoutes = require('./communicationRoutes');
const templateRoutes = require('./templateRoutes');
const dashboardRoutes = require('./dashboardRoutes');
const analyticsRoutes = require('./analyticsRoutes');
const employeeRoutes = require('./employeeRoutes');

router.use('/auth', authRoutes);
router.use('/meta', metaRoutes);

router.use(authenticate);

router.use('/customers', customerRoutes);
router.use('/followups', followupRoutes);
router.use('/communications', communicationRoutes);
router.use('/templates', templateRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/employees', employeeRoutes);

module.exports = router;

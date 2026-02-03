const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');
const webhookController = require('../controllers/webhookController');
const adminController = require('../controllers/adminController');
const twilioAuth = require('../middleware/twilioAuth');

// API Routes
router.post('/tasks', taskController.createTask);
router.get('/api/tasks', taskController.getTasks); // Optional JSON list

// Webhook
router.post('/whatsapp/webhook', twilioAuth, webhookController.handleIncomingMessage);

// Admin UI
router.get('/admin', adminController.renderDashboard);

// Index redirect
router.get('/', (req, res) => res.redirect('/admin'));

module.exports = router;

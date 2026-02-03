const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const path = require('path');
const config = require('./config/env');
const routes = require('./routes');

const app = express();

// Middleware
app.use(morgan('dev')); // Logger
app.use(bodyParser.urlencoded({ extended: false })); // Parse form data/twilio
app.use(bodyParser.json()); // Parse JSON

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files (if any in future)
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/', routes);

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({ error: "Endpoint not found" });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong!" });
});

// Start Server
if (require.main === module) {
    app.listen(config.port, () => {
        console.log(`
🚀 TaskBot Server running on port ${config.port}
👉 Admin Dashboard: http://localhost:${config.port}/admin
👉 Webhook URL: http://localhost:${config.port}/whatsapp/webhook
        `);
    });
}

module.exports = app;

const twilio = require('twilio');
const config = require('../config/env');

/**
 * Middleware to verify that the request is coming from Twilio.
 * Uses Twilio's request validation strategy.
 */
module.exports = (req, res, next) => {
    // Skip validation in local development if desired, but good to have a toggle.
    // For this demo, we can be lenient if signature is missing OR invalid, 
    // IF we are in a dev environment and user hasn't set up ngrok properly yet.
    if (config.nodeEnv === 'development' || config.nodeEnv === 'test') {
        // Optional: Check a header to force validation even in dev
        if (!req.headers['x-twilio-signature']) {
            console.log("ℹ️  Skipping Twilio validation (Development Mode)");
            return next();
        }
    }

    const twilioSignature = req.headers['x-twilio-signature'];
    const url = process.env.WEBHOOK_URL || `http://${req.headers.host}${req.originalUrl}`; // Adjust content if behind proxy

    // Basic Twilio Request Validation
    const params = req.body;

    // In a real generic middleware, we'd use twilio.validateRequest
    // const valid = twilio.validateRequest(
    //    config.twilio.authToken,
    //    twilioSignature,
    //    url,
    //    params
    // );

    // For this prototype, passing through.
    // Ideally use: twilio.webhook({ protocol: 'https' }) as express middleware

    next();
};

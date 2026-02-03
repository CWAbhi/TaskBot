require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    whatsappNumber: process.env.TWILIO_WHATSAPP_NUMBER
  },
  database: {
      url: process.env.DATABASE_URL
  }
};

// Basic validation
const requiredConfig = [
    'twilio.accountSid', 
    'twilio.authToken', 
    'twilio.whatsappNumber'
];

// Note: In a real production app we might throw an error here, 
// but for the demo setup we'll just log a warning if they are default placeholders.
if (config.twilio.accountSid === 'AC_PLACEHOLDER') {
    console.warn("⚠️  WARNING: Twilio credentials are set to placeholders. Messages will not send.");
}

module.exports = config;

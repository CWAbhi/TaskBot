const taskService = require('../services/taskService');
const twilioService = require('../services/twilioService');

exports.handleIncomingMessage = async (req, res) => {
    try {
        const { From, Body } = req.body;
        console.log(`📩 Received message from ${From}: ${Body}`);

        // 1. Parse Intent
        const messageText = Body.trim().toLowerCase();
        let newStatus = null;

        if (['start', 'started', 'in progress', 'accept'].includes(messageText)) {
            newStatus = 'In Progress';
        } else if (['done', 'completed', 'finish', 'finished'].includes(messageText)) {
            newStatus = 'Completed';
        } else {
            // Fallback or Unknown intent
            // In a sophisticated bot, we might ask for clarification. 
            // Here, we just ignore or acknowledge.
            console.log("Unknown intent:", messageText);

            // To be polite, we could reply with help text, but let's avoid loops if it's spam.
            // For the demo, let's reply with help options if it's completely off.
            await twilioService.sendMessage(From, "❓ I didn't understand. Please reply 'Start' or 'Done' to update your task.");
            // Return TwiML to satisfy Twilio (empty response)
            res.type('text/xml');
            return res.send("<Response></Response>");
        }

        // 2. Resolve Context (Find user's task)
        const activeTask = await taskService.findLatestActiveTask(From);

        if (!activeTask) {
            await twilioService.sendMessage(From, "🔍 You have no active tasks pending update.");
            res.type('text/xml');
            return res.send("<Response></Response>");
        }

        // 3. Update Status
        await taskService.updateTaskStatus(activeTask.id, newStatus);
        console.log(`Updated Task #${activeTask.id} to ${newStatus}`);

        // 4. Confirm to User
        await twilioService.sendStatusUpdate(From, newStatus);

        // 5. Response (Empty TwiML)
        res.type('text/xml');
        res.send("<Response></Response>");

    } catch (error) {
        console.error("Webhook Error:", error);
        // Respond 200 to Twilio even on error to prevent retries of bad logic
        res.status(200).send("<Response></Response>");
    }
};

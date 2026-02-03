const taskService = require('../services/taskService');
const twilioService = require('../services/twilioService');

exports.createTask = async (req, res) => {
    try {
        const { title, description, assignee_phone, due_date } = req.body;

        // Validation
        if (!title || !assignee_phone || !due_date) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Create Task in DB
        const newTask = await taskService.createTask({
            title,
            description,
            assignee: assignee_phone,
            dueDate: due_date
        });

        // Send Notification
        await twilioService.sendTaskNotification(newTask.assignee, newTask.title, newTask.dueDate.toDateString());

        // Return success
        res.status(201).json({
            message: 'Task created and assigned successfully',
            task: newTask
        });

    } catch (error) {
        console.error("Create Task Error:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getTasks(req.query);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

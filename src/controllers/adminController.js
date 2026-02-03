const taskService = require('../services/taskService');

exports.renderDashboard = async (req, res) => {
    try {
        const statusFilter = req.query.status || null;
        const tasks = await taskService.getTasks(statusFilter ? { status: statusFilter } : {});

        // Pass data to the view
        res.render('admin', {
            tasks,
            currentFilter: statusFilter
        });
    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).send("Error rendering dashboard");
    }
};

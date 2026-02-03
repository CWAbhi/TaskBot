const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Create a new task
 */
exports.createTask = async (data) => {
    // Validate inputs
    if (!data.title || !data.assignee || !data.dueDate) {
        throw new Error("Missing required fields: title, assignee, dueDate");
    }

    // Ensure assignee has whatsapp: prefix
    let assigneeRaw = data.assignee;
    if (!assigneeRaw.startsWith('whatsapp:')) {
        assigneeRaw = `whatsapp:${assigneeRaw}`;
    }

    return prisma.task.create({
        data: {
            title: data.title,
            description: data.description,
            assignee: assigneeRaw,
            dueDate: new Date(data.dueDate), // Ensure Date object
            status: "Not Started"
        }
    });
};

/**
 * Get task by ID
 */
exports.getTaskById = async (id) => {
    return prisma.task.findUnique({
        where: { id: parseInt(id) }
    });
};

/**
 * Get all tasks (optional filter)
 */
exports.getTasks = async (filter = {}) => {
    const where = {};
    if (filter.status) {
        where.status = filter.status;
    }
    return prisma.task.findMany({
        where,
        orderBy: { createdAt: 'desc' }
    });
};

/**
 * Update task status
 */
exports.updateTaskStatus = async (id, status) => {
    return prisma.task.update({
        where: { id: id },
        data: { status }
    });
};

/**
 * Find most recent active task for a user (Context for webhook)
 * In a real complex bot, we would handle conversational state (sessions).
 * For this "Mini" bot, we assume the user is replying to their most recent 'Not Started' or 'In Progress' task
 * OR we try to match via some ID if they provided it.
 * 
 * Heuristic: Find the latest task for this assignee that is NOT completed.
 */
exports.findLatestActiveTask = async (phoneNumber) => {
    return prisma.task.findFirst({
        where: {
            assignee: phoneNumber,
            status: {
                notIn: ['Completed', 'Done']
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};

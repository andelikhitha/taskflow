
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Task = require('../models/Task');

const allowedUpdateFields = ['title', 'description', 'status', 'priority', 'dueDate'];

const isInputError = error =>
    error.name === 'ValidationError' || error.name === 'CastError';

// GET - Fetch all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Unable to fetch tasks' });
    }
});

// POST - Add a new task
router.post('/', async (req, res) => {
    try {
        const body = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ message: 'Request body must be an object' });
        }

        const { title, description, status, dueDate, priority } = body;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Title must be a non-empty string'
            });
        }

        if (!priority || !['High', 'Medium', 'Low'].includes(priority)) {
            return res.status(400).json({
                message: 'Please select a valid priority'
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description || '',
            status: status || 'Pending',
            dueDate: dueDate || null,
            priority: priority
        });

        res.status(201).json(task);

    } catch (error) {
        if (isInputError(error)) {
            return res.status(400).json({ message: 'Invalid task data' });
        }
        res.status(500).json({ message: 'Unable to create task' });
    }
});

// PUT - Update task
router.put('/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const body = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ message: 'Request body must be an object' });
        }

        const updates = {};
        for (const field of allowedUpdateFields) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                updates[field] = body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'No allowed update fields provided' });
        }

        if (Object.prototype.hasOwnProperty.call(updates, 'title')) {
            if (typeof updates.title !== 'string' || !updates.title.trim()) {
                return res.status(400).json({ message: 'Title must be a non-empty string' });
            }
            updates.title = updates.title.trim();
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);

    } catch (error) {
        if (isInputError(error)) {
            return res.status(400).json({ message: 'Invalid task data' });
        }
        res.status(500).json({ message: 'Unable to update task' });
    }
});

// DELETE - Delete task
router.delete('/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: 'Unable to delete task' });
    }
});

module.exports = router;

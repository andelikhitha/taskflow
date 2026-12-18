
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET - Fetch all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add a new task
router.post('/', async (req, res) => {
    try {
        const { title, description, status, dueDate, priority } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Title is required'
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
        res.status(400).json({ message: error.message });
    }
});

// PUT - Update task
router.put('/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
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
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Delete task
router.delete('/:id', async (req, res) => {
    try {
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
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;

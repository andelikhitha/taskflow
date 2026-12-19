const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('TaskFlow API is running');
});

app.use('/api/tasks', require('./routes/taskRoutes'));

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    console.error('Unhandled API error:', error);

    const status = error.status === 400 ? 400 : 500;
    const message = status === 400 ? 'Invalid request' : 'Internal server error';

    res.status(status).json({ message });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch(() => {
        console.error('MongoDB connection failed. Server was not started. Check the database service and MONGO_URI configuration.');
        process.exit(1);
    });
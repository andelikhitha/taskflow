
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

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch(error => {
        console.log('MongoDB Error:', error.message);
    });

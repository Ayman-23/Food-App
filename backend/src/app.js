const express = require('express');
const foodModule = require('./modules/food/food.module');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/foods', foodModule);

module.exports = app;

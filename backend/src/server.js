const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const FoodController = require('./modules/food/food.controller');
const UserRoutes = require('./modules/users/user.routes');

const app = express();
app.use(bodyParser.json());

app.use(cors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Food routes
app.get('/api/foods', FoodController.getAll);
app.get('/api/foods/:id', FoodController.getById);
app.post('/api/foods', FoodController.create);
app.put('/api/foods/:id', FoodController.update);
app.delete('/api/foods/:id', FoodController.delete);

// User routes
app.use('/api/users', UserRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

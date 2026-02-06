const express = require('express');
const FoodController = require('./food.controller');

const router = express.Router();

router.get('/', FoodController.getAll);
router.get('/:id', FoodController.getById);
router.post('/', FoodController.create);
router.put('/:id', FoodController.update);
router.delete('/:id', FoodController.delete);

module.exports = router;

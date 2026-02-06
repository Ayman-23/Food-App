const FoodService = require('./food.service');

class FoodController {
  static async getAll(req, res) {
    const foods = await FoodService.getAllFoods();
    res.json(foods);
  }

  static async getById(req, res) {
    const food = await FoodService.getFoodById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  }

  static async create(req, res) {
    const food = await FoodService.createFood(req.body);
    res.status(201).json(food);
  }

  static async update(req, res) {
    const food = await FoodService.updateFood(req.params.id, req.body);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  }

  static async delete(req, res) {
    const success = await FoodService.deleteFood(req.params.id);
    if (!success) return res.status(404).json({ message: 'Food not found' });
    res.json({ message: 'Food deleted successfully' });
  }
}

module.exports = FoodController;

const pool = require('../../config/db');

class FoodService {
  static async getAllFoods() {
    const query = 'SELECT * FROM foods ORDER BY id';
    const { rows } = await pool.query(query);
    return rows;
  }

  static async getFoodById(id) {
    const query = 'SELECT * FROM foods WHERE id = $1';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }

  static async createFood(data) {
    const query =
      'INSERT INTO foods(name, description, price, is_available) VALUES($1, $2, $3, $4) RETURNING *';
    const values = [data.name, data.description, data.price, data.is_available ?? true];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async updateFood(id, data) {
    const query =
      'UPDATE foods SET name=$1, description=$2, price=$3, is_available=$4 WHERE id=$5 RETURNING *';
    const values = [data.name, data.description, data.price, data.is_available ?? true, id];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async deleteFood(id) {
    const query = 'DELETE FROM foods WHERE id=$1 RETURNING *';
    const { rows } = await pool.query(query, [id]);
    return rows.length > 0;
  }
}

module.exports = FoodService;

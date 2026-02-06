const pool = require('../../config/db');

class FoodDAO {
  static async getAll() {
    const { rows } = await pool.query('SELECT * FROM foods ORDER BY id');
    return rows;
  }

  static async getById(id) {
    const { rows } = await pool.query('SELECT * FROM foods WHERE id = $1', [id]);
    return rows[0];
  }

  static async create({ name, description, price, is_available }) {
    const { rows } = await pool.query(
      `INSERT INTO foods (name, description, price, is_available)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, description, price, is_available]
    );
    return rows[0];
  }

  static async update(id, { name, description, price, is_available }) {
    const { rows } = await pool.query(
      `UPDATE foods
       SET name = $1, description = $2, price = $3, is_available = $4
       WHERE id = $5
       RETURNING *`,
      [name, description, price, is_available, id]
    );
    return rows[0];
  }

  static async delete(id) {
    const result = await pool.query('DELETE FROM foods WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}

module.exports = FoodDAO;

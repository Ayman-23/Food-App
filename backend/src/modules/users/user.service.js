const pool = require('../../config/db');

class UserService {
  static async createUser({ username, password, role }) {
    // Keep password plain-text for now
    const query = 'INSERT INTO users(username, password, role) VALUES($1, $2, $3) RETURNING id, username, role';
    const values = [username, password, role];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async getUserByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = $1';
    const { rows } = await pool.query(query, [username]);
    return rows[0];
  }
}

module.exports = UserService;

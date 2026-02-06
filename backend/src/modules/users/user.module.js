const db = require('../../config/db');

const createUser = (username, password, role) => {
  return db.query(
    'INSERT INTO users (username, password, role) VALUES ($1, $2, $3) RETURNING id, username, role',
    [username, password, role]
  );
};

const findByUsername = (username) => {
  return db.query(
    'SELECT * FROM users WHERE username = $1',
    [username]
  );
};

module.exports = {
  createUser,
  findByUsername
};

const pool = require('../../config/db');

class UserController {
  static async register(req, res) {
    const { username, password, role } = req.body;
    if (!username || !password || !role)
      return res.status(400).json({ message: 'Missing fields' });

    try {
      const query =
        'INSERT INTO users(username, password, role) VALUES($1, $2, $3) RETURNING id, username, role';
      const values = [username, password, role];
      const { rows } = await pool.query(query, values);
      res.status(201).json(rows[0]);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

//   static async login(req, res) {
//     console.log("Log in INFO ++++++>", req.body);
//     const { username, password } = req.body;
//     if (!username || !password)
//       return res.status(400).json({ message: 'Missing username or password' });

//     try {
//       const query = 'SELECT * FROM users WHERE username = $1';
//       const { rows } = await pool.query(query, [username]);
//       const user = rows[0];

//       if (!user || user.password !== password)
//         return res.status(401).json({ message: 'Invalid credentials' });

//       res.json({
//         message: 'Login successful',
//         user: {
//           id: user.id,
//           username: user.username,
//           role: user.role,
//         },
//       });
//     } catch (err) {
//       res.status(500).json({ message: err.message });
//     }
//   }


static async login(req, res) {
    const jwt = require('jsonwebtoken');
  const { username, password } = req.body;
  const { rows } = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
  const user = rows[0];

  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Sign a JWT token
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'secretkey', // Use a strong secret in production
    { expiresIn: '1h' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, username: user.username, role: user.role }
  });
}

}

module.exports = UserController;

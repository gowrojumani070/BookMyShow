const express = require('express');
const pool = require('./db'); // Import the database connection
const app = express();
const port = 3000;

app.use(express.json());

// Sample route to test database connection
app.get('/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()'); // Simple query to get current time
    res.json({ message: 'Database connected', data: result.rows[0] });
  } catch (err) {
    console.error('Database query error:', err.stack);
    res.status(500).json({ error: 'Database error' });
  }
});

// Sample route from your original setup
app.get('/', (req, res) => {
  res.send('Hello from your Node.js backend!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
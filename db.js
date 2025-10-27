require('dotenv').config();
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Path to your CA certificate
const caCertPath = path.join(__dirname, 'certs/ca.pem'); // Ensure this matches the file name

// Check if the CA certificate file exists
let caCert;
try {
  caCert = fs.readFileSync(caCertPath);
} catch (err) {
  console.error(`Error reading CA certificate at ${caCertPath}:`, err.message);
  process.exit(1); // Exit the process if the certificate is missing
}

const pool = new Pool({
  user: 'avnadmin',
  host: 'pg-2d9ccd55-keevle-fa88.d.aivencloud.com',
  database: 'defaultdb',
  password: process.env.DB_PASSWORD,
  port: 24550,
  ssl: {
    rejectUnauthorized: true,
    ca: caCert,
  },
});

// Test the connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Connected to PostgreSQL database');
  release();
});

module.exports = pool;
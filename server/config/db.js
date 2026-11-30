// Database connection using mysql2 (plain SQL, no ORM).
// A "pool" keeps several connections open and reuses them.
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST, // "mysql" = the docker-compose service name
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

// Extra safety: retry until MySQL accepts connections (in addition to the compose healthcheck)
async function waitForDb(retries = 15, delayMs = 3000) {
  for (let i = 1; i <= retries; i++) {
    try {
      await pool.query("SELECT 1");
      console.log("Connected to MySQL");
      return;
    } catch (err) {
      console.log(`MySQL not ready (attempt ${i}/${retries}), retrying...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error("Could not connect to MySQL");
}

module.exports = { pool, waitForDb };

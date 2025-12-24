const mysql = require('mysql2');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'smguser',
  password: 'Smg123!', // replace with your MySQL root password
  database: 'smg_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

connection.getConnection((err, conn) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL database ✅');
    conn.release();
  }
});

module.exports = connection.promise();

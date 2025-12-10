const mysql = require('mysql2');

export const mysqlPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',   // แก้ถ้ามี password
  database: '6701104_dit205',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10
});

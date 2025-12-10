const mysql = require('mysql2');

export const mysqlPool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',      // ถ้าคุณมีรหัสผ่านให้ใส่ตรงนี้
  database: '6701104_dit205',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10
});

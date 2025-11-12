const mysql = require('mysql2');
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'fazenda',
  database: 'empresa'
});
module.exports = pool.promise();
const { Pool } = require("pg");
const config = require("../config/config");

const pool = new Pool(config.db);

const loginUser = async (username, password) => {
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const result = await pool.query(query);
  return result.rows;
};

const executeQuery = async (query) => {
  const result = await pool.query(query);
  return result.rows;
};

const executeCode = (code) => {
  console.log("Executing code:", code);
  const result = eval(code);
  return result;
};

module.exports = {
  loginUser,
  executeQuery,
  executeCode,
};

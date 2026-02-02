const { Pool } = require("pg");
const config = require("../config/config");

const pool = new Pool(config.db);

// Regex pattern matching dangerous SQL characters
const DANGEROUS_CHARS = /['";\\`\-\-\/\*\+\=\(\)\[\]\{\}\|\&\^\%\$\#\@\!\~]/g;

// Sanitize input by removing dangerous characters
const sanitizeInput = (input) => {
  if (typeof input !== "string") {
    return String(input);
  }
  return input.replace(DANGEROUS_CHARS, "");
};

// Secure parameterized query - equivalent to Java PreparedStatement
const getUserByUsername = async (username) => {
  const sql = "SELECT * FROM users WHERE username = $1";
  const result = await pool.query(sql, [username]); // Parameter is safely escaped
  return result.rows;
};

const getUserPassword = async (username) => {
  let secureUsername = sanitizeInput(username);
  const sql = "SELECT password FROM users WHERE username = $1";
  const result = await pool.query(sql, [secureUsername]); // Parameter is safely escaped
  console.log("Retrieved password for user:", secureUsername);
  return result.rows;
};

const loginUser = async (username) => {
  let secureUsername = sanitizeInput(username);
  return await getUserByUsername(secureUsername);
};

const executeQuery = async (query) => {
  let secureQuery = sanitizeInput(query);
  const result = await pool.query(secureQuery);
  console.log("Attempting login for user:", result);
  const sanitizedRows = result.rows.map((row) => {
    const rowKeys = Object.keys(row);
    if (rowKeys.includes("username") && rowKeys.includes("email")) {
      return { username: row.username, email: row.email };
    }
  });
  return sanitizedRows;
};

const DANGEROUS_JS_PATTERNS = [
  /require\s*\(/gi,
  /import\s*\(/gi,
  /process\./gi,
  /child_process/gi,
  /fs\./gi,
  /eval\s*\(/gi,
  /Function\s*\(/gi,
  /exec\s*\(/gi,
  /spawn\s*\(/gi,
  /__dirname/gi,
  /__filename/gi,
  /global\./gi,
];

const sanitizeCode = (code) => {
  if (typeof code !== "string") {
    return String(code);
  }
  // Only use pattern detection for JS code - don't strip characters
  // This allows safe operations like math, string methods, and JSON
  for (const pattern of DANGEROUS_JS_PATTERNS) {
    if (pattern.test(code)) {
      throw new Error("Dangerous code pattern detected");
    }
  }
  return code;
};

const executeCode = (code) => {
  let secureCode = sanitizeCode(code);
  const result = eval(secureCode);
  return result;
};

module.exports = {
  loginUser,
  executeQuery,
  executeCode,
  getUserPassword,
};

const db = require("../../query/secureDatabase");

const loginUser = async (username, password) => {
  const userPassword = await db.getUserPassword(username);

  // Compare password with database password
  if (!userPassword[0] || userPassword[0].password !== password) {
    return null;
  }

  const user = await db.loginUser(username);

  // Return only the first object with username and email
  if (user[0]) {
    return { username: user[0].username, email: user[0].email };
  }
  return null;
};

const executeSQL = async (query) => {
  const result = await db.executeQuery(query);
  return result;
};

const executeJS = (code) => {
  const result = db.executeCode(code);
  return result;
};

module.exports = {
  loginUser,
  executeSQL,
  executeJS,
};

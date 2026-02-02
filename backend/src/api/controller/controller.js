const db = require("../../query/database");

const loginUser = async (username, password) => {
  const user = await db.loginUser(username, password);
  return user;
};

const executeJS = (code) => {
  const result = db.executeCode(code);
  return result;
};

module.exports = {
  loginUser,
  executeJS,
};

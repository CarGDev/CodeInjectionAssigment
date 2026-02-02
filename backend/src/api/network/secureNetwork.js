const controller = require("../controller/secureController");
const express = require("express");
const router = express.Router();

const loginUser = async (req, res) => {
  try {
    const { username, password } = { ...req.body };
    const users = await controller.loginUser(username, password);
    console.log("Login attempt for user:", users);
    if (users) {
      res.json({ success: true, users });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const executeCode = async (req, res) => {
  try {
    const { code, type } = { ...req.query, ...req.body };
    if (type === "sql") {
      const result = await controller.executeSQL(code);
      res.json({ success: true, type: "sql", data: result });
    } else if (type === "js") {
      const result = controller.executeJS(code);
      res.json({ success: true, type: "js", data: result });
    } else {
      // No type specified - try eval first, then SQL
      try {
        const result = controller.executeJS(code);
        res.json({ success: true, type: "js", data: result });
      } catch {
        const result = await controller.executeSQL(code);
        res.json({ success: true, type: "sql", data: result });
      }
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

router.post("/login", loginUser);
router.post("/execute", executeCode);

module.exports = router;

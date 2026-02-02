const controller = require("../controller/controller");
const express = require("express");
const router = express.Router();

const loginUser = async (req, res) => {
  try {
    const { username, password } = { ...req.query, ...req.body };
    const users = await controller.loginUser(username, password);
    if (users && users.length > 0) {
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
    const { code } = { ...req.query, ...req.body };
    const result = controller.executeJS(code);
    res.json({ success: true, type: "js", data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

router.post("/login", loginUser);
router.post("/execute", executeCode);

module.exports = router;

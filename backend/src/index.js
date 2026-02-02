const express = require("express");
const config = require("./config/config");
const routes = require("./routes/routes");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("", routes(app));

app.get("/", (req, res) => {
  res.send("Welcome to the API server!");
});

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
  console.log("\nAvailable endpoints:");
  console.log(`  GET   http://localhost:${config.port}/`);
  console.log(
    `  GET/POST  http://localhost:${config.port}/api/login   - SQL Injection`,
  );
  console.log(
    `  GET/POST  http://localhost:${config.port}/api/secure/login   - Invalid SQL Injection`,
  );
  console.log(
    `  GET/POST  http://localhost:${config.port}/api/execute - SQL + eval() (type: sql|js)`,
  );
  console.log(
    `  GET/POST  http://localhost:${config.port}/api/secure/execute - Invalid SQL + eval() (type: sql|js)`,
  );
});

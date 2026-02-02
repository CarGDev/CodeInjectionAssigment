const network = require("../api/network/network");
const secureNetwork = require("../api/network/secureNetwork");

const routes = (app) => {
  app.use("/api", network);
  app.use("/api/secure", secureNetwork);
  return network;
};

module.exports = routes;

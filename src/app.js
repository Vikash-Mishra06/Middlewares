const express = require("express");
const Homerouter = require("./routes/index.routes");

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log("This middleware is between app and route");
  next();
});

app.use("/", Homerouter);

module.exports = app;

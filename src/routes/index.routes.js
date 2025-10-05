const express = require("express");
const router = express.Router();

router.use((req, res, next) => {
  console.log("This Middleware us between router and api");
  next();
});

router.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Home Page",
  });
});

module.exports = router;

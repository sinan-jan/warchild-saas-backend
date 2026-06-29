const express = require("express");
const router = express.Router();

const { applyStudent } = require("../controllers/application.controller");

router.post("/apply", applyStudent);

module.exports = router;

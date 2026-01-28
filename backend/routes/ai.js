const express = require("express");
const { getAIInsights } = require("../controllers/aiController");
const protect = require("../middlewares/auth");

const router = express.Router();

router.post("/insight", protect, getAIInsights);

module.exports = router;

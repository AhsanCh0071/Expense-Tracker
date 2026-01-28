const express = require("express");
const {
  addExpense,
  getExpense,
  updateExpense,
  deleteExpense,
} = require("../controllers/expense");
const protect = require("../middlewares/auth");

const router = express.Router();

router.route("/").post(protect, addExpense).get(protect, getExpense);

router.route("/:id").put(protect, updateExpense).delete(protect, deleteExpense);

module.exports = router;

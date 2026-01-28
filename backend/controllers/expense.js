const Expense = require("../models/expense");

exports.addExpense = async (req, res) => {
  const { type, category, amount, title, date } = req.body;
  try {
    const expense = await Expense.create({
      user: req.user._id,
      type,
      amount,
      category,
      title,
      date,
    });
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getExpense = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({
      date: -1,
    });
    res.json({ expenses });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not Authorized" });
    }
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedExpense);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not Found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    await expense.deleteOne();

    return res.json({ message: "Deleted Successfully!" });
  } catch (error) {
    return res.json({ message: "Unable to delete" });
  }
};

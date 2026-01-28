import React, { useState, useEffect } from "react";
import api from "../services/api";

function ExpenseForm({ editingExpense, setEditingExpense, fetchExpenses }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        type: editingExpense.type || "expense",
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingExpense) {
        // Update existing expense
        await api.put(`/expense/${editingExpense._id}`, form);
        setEditingExpense(null); // exit edit mode
      } else {
        // Add new expense
        await api.post("/expense", form);
      }
      setForm({ title: "", amount: "", category: "", type: "expense" });
      fetchExpenses(); // refresh expense list
    } catch (error) {
      console.error("Error saving expense: ", error);
      alert(error.response?.data?.message || "Error saving expense");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          placeholder="Amount"
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className={`${
            editingExpense ? "bg-green-500" : "bg-indigo-500"
          } text-white px-4 py-2 rounded hover:bg-opacity-80`}
        >
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;

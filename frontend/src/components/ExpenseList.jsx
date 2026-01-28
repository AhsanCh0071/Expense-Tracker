import React from "react";
import api from "../services/api";

function ExpenseList({ expenses, setEditingExpense, fetchExpenses }) {
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this expense?")) return;
    try {
      await api.delete(`/expense/${id}`);
      fetchExpenses(); // refresh list after delete
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert(error.response?.data?.message || "Failed to delete expense");
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Expenses</h2>
      <ul className="border rounded p-2 mt-4">
        {expenses.map((exp) => (
          <li key={exp._id} className="flex justify-between items-center mb-2">
            <span>
              {exp.title} - ${exp.amount} ({exp.category})
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setEditingExpense(exp)}
                className="bg-yellow-400 px-2 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(exp._id)}
                className="bg-red-500 px-2 rounded text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;

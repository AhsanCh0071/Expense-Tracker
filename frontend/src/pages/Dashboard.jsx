import React, { useState, useEffect } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import api from "../services/api";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  // Fetch all expenses
  const fetchExpenses = async () => {
    try {
      const res = await api.get("/expense");
      setExpenses(res.data.expenses || res.data.expense);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={fetchExpenses}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Refresh
        </button>
      </div>

      <ExpenseForm
        editingExpense={editingExpense}
        setEditingExpense={setEditingExpense}
        fetchExpenses={fetchExpenses}
      />

      <ExpenseList
        expenses={expenses}
        setEditingExpense={setEditingExpense}
        fetchExpenses={fetchExpenses}
      />
    </div>
  );
}

export default Dashboard;

import { useEffect, useState } from "react";
import { getExpenses } from "../service/expenseService";
import MonthFilter from "../filters/MonthFilter";
import ExpenseBarChart from "../charts/ExpenseBarChart";
import ExpensePieChart from "../charts/ExpensePieChart";
import AiInsightCard from "../insights/AiInsightCard";

const Analytics = () => {
  const [expenses, setExpenses] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    getExpenses().then(setExpenses);
  }, []);

  const filtered = expenses.filter((exp) => {
    const d = new Date(exp.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const categoryTotals = {};
  let total = 0;

  filtered.forEach((exp) => {
    categoryTotals[exp.category] =
      (categoryTotals[exp.category] || 0) + exp.amount;
    total += exp.amount;
  });

  const chartData = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Analytics</h2>

      <MonthFilter
        month={month}
        year={year}
        setMonth={setMonth}
        setYear={setYear}
      />

      <div className="flex gap-8 flex-wrap">
        <ExpensePieChart data={chartData} />
        <ExpenseBarChart data={chartData} />
      </div>

      <AiInsightCard
        total={total}
        categories={categoryTotals}
        month={month + 1}
        year={year}
      />
    </div>
  );
};

export default Analytics;

import { PieChart, Pie, Tooltip, Cell } from "recharts";

const COLORS = ["#4f46e5", "#22c55e", "#f97316", "#ef4444", "#14b8a6"];

const ExpensePieChart = ({ data }) => {
  return (
    <PieChart width={500} height={400}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        outerRadius={100}
        label={({ name, value }) => `${name}: $${value}`} // <-- show category + amount
      >
        {data.map((_, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip
        formatter={(value, name) => [`$${value}`, name]} // tooltip shows amount with category
      />
    </PieChart>
  );
};

export default ExpensePieChart;

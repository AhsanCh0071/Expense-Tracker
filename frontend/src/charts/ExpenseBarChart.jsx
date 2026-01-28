import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const ExpenseBarChart = ({ data }) => {
  return (
    <BarChart width={400} height={400} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  );
};

export default ExpenseBarChart;

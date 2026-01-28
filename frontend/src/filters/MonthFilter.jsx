const MonthFilter = ({ month, year, setMonth, setYear }) => {
  return (
    <div className="flex gap-4 mb-6">
      <select
        className="border p-2 rounded"
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
      >
        {[...Array(12)].map((_, i) => (
          <option key={i} value={i}>
            {new Date(0, i).toLocaleString("default", { month: "long" })}
          </option>
        ))}
      </select>

      <select
        className="border p-2 rounded"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
      >
        {[2024, 2025, 2026].map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
};

export default MonthFilter;

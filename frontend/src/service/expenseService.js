import api from "../services/api";

export const getExpenses = async () => {
  const res = await api.get("/expense");
  return res.data.expenses;
};

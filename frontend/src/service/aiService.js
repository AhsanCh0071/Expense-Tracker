import api from "../services/api";
export const getAIInsight = async (data) => {
  const res = await api.post("/ai/insight", data);
  return res.data.insight;
};

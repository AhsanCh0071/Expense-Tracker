import { useEffect, useState } from "react";
import { getAIInsight } from "../service/aiService";
const AiInsightCard = ({ total, categories, month, year }) => {
  const [insight, setInsight] = useState("Generating AI insights...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!total) return;

    getAIInsight({ total, categories, month, year })
      .then(setInsight)
      .catch(() => setInsight("AI service unavailable"))
      .finally(() => setLoading(false));
  }, [total, categories, month, year]);

  return (
    <div className="bg-indigo-100 p-4 rounded shadow mt-6">
      <h3 className="font-semibold mb-2">AI Insights</h3>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <pre className="whitespace-pre-wrap">{insight}</pre>
      )}
    </div>
  );
};

export default AiInsightCard;

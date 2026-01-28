const axios = require("axios");

exports.getAIInsights = async (req, res) => {
  const { total, categories, month, year } = req.body;

  if (!total || !categories) {
    return res.status(400).json({ message: "Missing data for AI insight" });
  }

  try {
    const prompt = `
You are a personal finance assistant.
Analyze the user's monthly expenses and give 3 short bullet-point tips.

Month: ${month}/${year}
Total Spending: ${total}

Category Breakdown:
${Object.entries(categories)
  .map(([key, value]) => `${key}: ${value}`)
  .join("\n")}
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const insight = response.data.choices[0].message.content;
    res.json({ insight });
  } catch (error) {
    console.error("Groq Error:", error.response?.data || error.message);
    res.status(500).json({ message: "AI service error" });
  }
};

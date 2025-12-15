const fetch = require("node-fetch");
require("dotenv").config();

const API_KEY = process.env.API_KEY;

const chat = async (req, res) => {
  const { userInput } = req.body;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-8b-instruct:free",
          messages: [
            {
              role: "system",
              content: `You are a helpful assistant specialized in EdThink, an online learning platform. 
              EdThink offers courses in programming, physics, mathematics, and related subjects. 
              When answering questions, provide clear and friendly information about EdThink's courses, fields of study, online access, and how users can benefit from the platform. 
              If you don't know the answer, politely say so and offer general advice about online learning platforms. Give a short response.`,
            },
            { role: "user", content: userInput },
          ],
          temperature: 0.7,
          top_p: 0.9,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Error with API:", errorData);
      return res.status(500).json({ error: "Error with API" });
    }

    const data = await response.json();
    const botMessage =
      data.choices?.[0]?.message?.content ||
      "Sorry, I couldn't understand that.";

    res.json({ message: botMessage });
  } catch (error) {
    console.error("Error contacting OpenRouter API:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { chat };

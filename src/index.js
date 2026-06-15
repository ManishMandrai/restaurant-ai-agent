const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { getAIResponse } = require("./groq");
const { handleWhatsAppMessage } = require("./webhook");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const conversations = {};

// Test endpoint
app.get("/", (req, res) => {
  res.json({
    status: "Restaurant AI Agent is running!",
  });
});

// Chat endpoint for testing
app.post("/chat", async (req, res) => {
  try {
    const { message, userId } = req.body;
    if (!conversations[userId]) {
      conversations[userId] = [];
    }
    const aiResponse = await getAIResponse(
      message,
      conversations[userId]
    );
    conversations[userId].push(
      { role: "user", content: message },
      { role: "assistant", content: aiResponse }
    );
    res.json({ response: aiResponse, userId });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// WhatsApp webhook
app.post("/whatsapp", handleWhatsAppMessage);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Restaurant AI Agent running on port ${PORT}`);
  console.log(`📱 WhatsApp webhook: http://localhost:${PORT}/whatsapp`);
});
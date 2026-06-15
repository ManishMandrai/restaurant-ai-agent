const twilio = require("twilio");
const { getAIResponse } = require("./groq");
require("dotenv").config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

// Store conversations
const conversations = {};

async function handleWhatsAppMessage(req, res) {
  try {
    const incomingMsg = req.body.Body;
    const from = req.body.From;

    console.log(`📱 Message from ${from}: ${incomingMsg}`);

    // Get or create conversation
    if (!conversations[from]) {
      conversations[from] = [];
    }

    // Get AI response
    const aiResponse = await getAIResponse(
      incomingMsg,
      conversations[from]
    );

    // Save to history
    conversations[from].push(
      { role: "user", content: incomingMsg },
      { role: "assistant", content: aiResponse }
    );

    // Keep last 10 messages only
    if (conversations[from].length > 10) {
      conversations[from] = conversations[from].slice(-10);
    }

    console.log(`🤖 AI Response: ${aiResponse}`);

    // Send reply via Twilio
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(aiResponse);

    res.type("text/xml");
    res.send(twiml.toString());

  } catch (error) {
    console.error("Webhook error:", error);
    res.status(500).send("Error");
  }
}

module.exports = { handleWhatsAppMessage };
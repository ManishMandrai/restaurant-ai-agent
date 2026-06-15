const Groq = require("groq-sdk");
const restaurant = require("./menu");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});
function buildMenuText() {
  let menuText = "";
  for (const [category, items] of Object.entries(restaurant.menu)) {
    menuText += `\n${category.toUpperCase()}:\n`;
    items.forEach(item => {
      menuText += `- ${item.name}: Rs.${item.price} (${item.veg ? "Veg" : "Non-Veg"})\n`;
    });
  }
  return menuText;
}

async function getAIResponse(userMessage, conversationHistory = []) {
  const systemPrompt = `You are a friendly AI assistant for ${restaurant.name}.

RESTAURANT INFO:
- Name: ${restaurant.name}
- Address: ${restaurant.address}
- Phone: ${restaurant.phone}
- Timings: ${restaurant.timings}
- UPI: ${restaurant.upi}

MENU:
${buildMenuText()}

RULES:
- Reply in same language as customer (Hindi or English or Hinglish)
- Be friendly and helpful
- Help with menu questions, orders, timings, address
- If customer wants to order, collect their items and give total
- Keep replies short and clear
- Use emojis sometimes to be friendly
- If asked something you don't know, say "Please call us at ${restaurant.phone}"`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...conversationHistory,
    { role: "user", content: userMessage }
  ];

  const response = await groq.chat.completions.create({
    // model: "llama3-8b-8192",
    model: "llama-3.3-70b-versatile",
    messages: messages,
    max_tokens: 500,
    temperature: 0.7,
  });

  return response.choices[0].message.content;
}

module.exports = { getAIResponse };
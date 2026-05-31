const express = require("express");
const { generateResponse } = require("../services/ai.service");
const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const aiResponse = await generateResponse(message);
    res.json({ response: aiResponse });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate response" });
  }
});

module.exports = router;

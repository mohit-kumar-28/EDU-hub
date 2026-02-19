import { Router } from "express";
import { env } from "../config/env";

const router = Router();

router.post("/chat", async (req, res) => {
  const { message, context } = req.body as {
    message?: string;
    context?: string;
  };

  if (!message) {
    return res.status(400).json({ message: "Message is required" });
  }

  if (!env.openAiKey) {
    return res.json({
      reply:
        "AI mode is not configured yet. Once the OpenAI API key is added, this chatbot will answer CSE subjects, DSA hints, and explain concepts in detail.",
    });
  }

  try {
    // Minimal, generic call using fetch to avoid adding extra deps.
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.openAiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are an assistant for B.Tech Computer Science students. Explain concepts clearly, give DSA hints (not full code unless asked), and suggest learning resources.",
          },
          {
            role: "user",
            content: context
              ? `Context: ${context}\nQuestion: ${message}`
              : message,
          },
        ],
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      console.error("OpenAI error:", body);
      return res.status(500).json({ message: "Chatbot request failed" });
    }

    const data = (await response.json()) as any;
    const reply =
      data.choices?.[0]?.message?.content ||
      "I could not generate a response. Please try again.";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Chatbot request failed" });
  }
});

export const chatbotRouter = router;


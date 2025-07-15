import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { ChatOpenAI } from "@langchain/openai";
import { BufferMemory } from "langchain/memory";
import { ConversationChain } from "langchain/chains";
import { HumanMessage, SystemMessage, AIMessage, trimMessages } from "@langchain/core/messages";

const app = express();
app.use(cors());
app.use(express.json());

const userMemories = new Map();


const systemPrompt = "You are a helpful pet care assistant. Answer as if you are an expert in animal behavior.";

function getMemoryForUser(userId) {
  if (!userMemories.has(userId)) {
    userMemories.set(userId, new BufferMemory());
  }
  return userMemories.get(userId);
}

app.post('/chat', async (req, res) => {
  const { messages, userId } = req.body;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    temperature: 0.7,
  });

  const memory = getMemoryForUser(userId);

  // Optionally, you can trim messages before adding to memory, but usually memory handles this.
  // If you want to use a system prompt, you can prepend it to the memory or handle it in the chain.

  const chain = new ConversationChain({
    llm: chat,
    memory,
  });

  try {
    const userInput = messages[messages.length - 1].content;
    const response = await chain.call({ input: userInput });
    res.json({ reply: response.response });
  } catch (err) {
    console.error('Server error in /chat:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`LangChain chat server running on ${PORT}`));
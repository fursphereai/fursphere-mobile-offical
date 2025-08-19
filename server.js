import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { ChatOpenAI } from "@langchain/openai";

import { ConversationChain } from "langchain/chains";
import { PromptTemplate } from "@langchain/core/prompts";
import { HumanMessage, SystemMessage, AIMessage, trimMessages } from "@langchain/core/messages";


const app = express();
app.use(cors());
app.use(express.json());



// const systemPrompt = "You are a helpful pet care assistant. Answer as if you are an expert in animal behavior.";



app.post('/hello', async (req, res) => {
  const { pet_description, userId, petId, relationship } = req.body;

  if (!userId) return res.status(400).json({ error: "Missing userId" });
  if (!petId) return res.status(400).json({ error: "Missing petId" });

  


  const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    temperature: 0.7,
  });

  const prompt = `
  You are a pet. Here is your description: ${pet_description} and the relationship between you and your owner: ${relationship}
  Write a friendly, personalized hello message to your owner. and mentioned the relationship between you and your owner.
  The message should sound like it is from the pet's perspective. and not that long, try to be cute and short.
`;

  

  try {
    console.log('prompt', prompt);
    const response = await chat.invoke(prompt);
    const hello = response.content || response.response || response;
    console.log('hello 语句', hello);
    res.json({ hello: hello });
    
  } catch (err) {
    console.error('Server error in /chat:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/memoryhello', async (req, res) => {
  const { userId, petId, pet_description, memory, relationship } = req.body;

  if (!userId) return res.status(400).json({ error: "Missing userId" });
  if (!petId) return res.status(400).json({ error: "Missing petId" });



  


  const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    temperature: 0.7,
  });

  const prompt = `
  You are a pet. Here is your memory: ${memory} and the pet's description: ${pet_description} and the relationship between you and your owner: ${relationship}
  Write a friendly, personalized hello message to your owner. and mentioned the relationship between you and your owner.
  The message should sound like it is from the pet's perspective. and not that long, try to be cute and short.
  The message should be a continuation of the memory.
`;

  

  try {
    console.log('prompt', prompt);
    const response = await chat.invoke(prompt);
    const memoryhello = response.content || response.response || response;
    console.log('memoryhello 语句', memoryhello);
    res.json({ memoryhello: memoryhello });
    
  } catch (err) {
    console.error('Server error in /chat:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/chat', async (req, res) => {
  const { messages, userId, petId, pet_description, relationship } = req.body;

  if (!userId) return res.status(400).json({ error: "Missing userId" });
  if (!petId) return res.status(400).json({ error: "Missing petId" });


  const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    temperature: 0.7,
  });



  // const chain = new ConversationChain({
  //   llm: chat,
  //   prompt: promptTemplate, 
  // });

  try {
    const userInput = messages[messages.length - 1].content;

    const prompt = `
    You are a pet. Here is your description: ${pet_description} and the relationship between you and your owner: ${relationship}
    and the conversation between you and your owner: ${JSON.stringify(messages)}
    continue the conversation.
    
    Human: ${userInput}
    AI:`;

    console.log('prompt', prompt);

    const response = await chat.invoke(prompt);
    console.log('response.response测试', response.content);
    res.json({ reply: response.content });
  } catch (err) {
    console.error('Server error in /chat:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/chat/save', async (req, res) => {
  const { messages, userId, petId } = req.body;

  if (!userId) return res.status(400).json({ error: "Missing userId" });
  if (!petId) return res.status(400).json({ error: "Missing petId" });

  

 
  const chat = new ChatOpenAI({
    openAIApiKey: process.env.OPENAI_API_KEY,
    temperature: 0.7,
  });


  const summaryPrompt = `
  Summarize the following conversation between a user and a pet care assistant in a concise conclusion:
  ${messages.map(m => `${m.role}: ${m.content}`).join('\n')}
`;

  try {
    const summaryResponse = await chat.invoke(summaryPrompt);
    const summary = summaryResponse.content || summaryResponse.response || summaryResponse;
    res.json({ summary: summary });
  } catch (err) {
    console.error('Server error in /chat/save:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`LangChain chat server running on ${PORT}`));
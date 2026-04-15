import { config } from "dotenv";
config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";

// 1. Create Gemini model
const model = new ChatGoogleGenerativeAI({
 model: "gemini-2.5-flash",
  maxOutputTokens: 2048,
  temperature: 0.7,
  apiKey: process.env.GEMINI_API_KEY,
});

// 2. Create prompt
const prompt = PromptTemplate.fromTemplate(
  "Explain the concept of {topic} to a beginner."
);

// 3. Create chain using pipe
const chain = prompt.pipe(model);

// 4. Run chain
async function runChain() {
  const res = await chain.invoke({
    topic: "quantum computing",
  });

  console.log("Gemini Response:\n");
  console.log(res.content);
}

runChain();
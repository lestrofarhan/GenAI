import OpenAI from "openai";
import { configDotenv } from "dotenv";

configDotenv();
console.log(process.env.GROK_API_KEY);

const client = new OpenAI({ apiKey: process.env.GROK_API_KEY });


(async () => {
    const models = await client.models.list();
    console.log("Available models:", models.data.map(m => m.id));
})();
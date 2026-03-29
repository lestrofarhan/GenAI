import express from "express";
import PromptSync from "prompt-sync";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { configDotenv } from "dotenv";
import get_current_weather, { weatherTool } from "./tools/weather.js";
import get_current_time, { timeTool } from "./tools/time.js";

const app = express()


configDotenv()
const prompt = PromptSync()
const port = process.env.PORT
const genAI = new GoogleGenerativeAI(`${process.env.GEMINI_API_KEY}`)
const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: "You are a Chat bot named Memorista who provides user friendly responses",
    tools: [weatherTool, timeTool]
})

console.log("ChatBot is Here");

const startChat = async (params) => {
    const chat = model.startChat({
        history: []
    })


    while (true) {
        const userMsg = prompt("Ask anything: ")
        if (userMsg === "exit") break
        let aiRespone = await chat.sendMessage(userMsg)
        const calls = aiRespone.response.functionCalls()

        if (calls) {
            for (const call of calls) {
                let toolResponse;

                if (call.name === "get_current_weather") {
                    toolResponse = await get_current_weather(call.args.location);
                } else if (call.name === "get_current_time") {
                    toolResponse = await get_current_time(call.args.timeZone);
                }

                // Send each result back to the model
                aiRespone = await chat.sendMessage([{
                    functionResponse: {
                        name: call.name,
                        response: toolResponse
                    }
                }]);
            }
        }
        console.log(aiRespone.response.text());

    }
}

startChat()
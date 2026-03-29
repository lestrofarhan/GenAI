import { configDotenv } from "dotenv";

configDotenv()


const weatherTool = {
    functionDeclarations: [{
        name: "get_current_weather",
        description: "Get the current weather for a specific location",
        parameters: {
            type: "object",
            properties: {
                location: {
                    type: "string",
                    description: "The city name, e.g. London, UK",
                },
            },
            required: ["location"],
        },
    }],
}

async function get_current_weather(location) {
    const API_KEY = `${process.env.WEATHER_API_KEY}`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    return {
        location: data.name,
        temperature: `${data.main.temp}°C`,
        condition: data.weather[0].description,
        humidity: `${data.main.humidity}%`
    };
}

export default get_current_weather
export {weatherTool}
require("dotenv").config();
require("dns").setDefaultResultOrder("ipv4first"); // avoids a common Windows connection hang

const base = "https://generativelanguage.googleapis.com/v1beta/";
const key = process.env.AI_API_KEY;

async function listModels() {
  const start = Date.now();
  try {
    const response = await fetch(base + "models?pageSize=200", {
      headers: { "x-goog-api-key": key },
      signal: AbortSignal.timeout(20000),
    });
    const data = await response.json();
    const seconds = ((Date.now() - start) / 1000).toFixed(1);
    console.log("Model list -> status", response.status, "in", seconds, "seconds");

    if (data.models) {
      for (let i = 0; i < data.models.length; i++) {
        if (data.models[i].name.includes("flash")) {
          console.log("   ", data.models[i].name);
        }
      }
    }
  } catch (err) {
    console.log("Model list -> FAILED:", err.message);
  }
}

async function tryModel(modelName) {
  const start = Date.now();
  try {
    const response = await fetch(base + "models/" + modelName + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Say hello in 5 words." }] }],
      }),
      signal: AbortSignal.timeout(40000),
    });
    const data = await response.json();
    const seconds = ((Date.now() - start) / 1000).toFixed(1);
    console.log(modelName, "-> status", response.status, "in", seconds, "seconds");
    if (!response.ok) {
      console.log("   ", JSON.stringify(data).slice(0, 200));
    }
  } catch (err) {
    console.log(modelName, "-> FAILED:", err.message);
  }
}

async function run() {
  await listModels();
  await tryModel("gemini-3.8-flash");
  await tryModel("gemini-3.6-flash");
  await tryModel("gemini-3.5-flash-lite");
}

run();
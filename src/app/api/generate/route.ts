import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });
  const { input } = await req.json();

  const completion = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: "You are an expert startup and entrepreneurship AI assistant. Be concise, actionable, and professional. Generate a professional changelog. Include: version header, categorized changes (Features, Improvements, Bug Fixes, Breaking Changes, Deprecations), formatted for developer and end-user audiences."
      },
      { role: "user", content: input }
    ],
    temperature: 0.7,
  });

  return Response.json({ result: completion.choices[0].message.content });
}

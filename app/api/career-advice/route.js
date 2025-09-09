import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { interests, goals } = await req.json();

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
        process.env.GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Student interests: ${interests}, goals: ${goals}.
Give career guidance in simple steps.`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    const advice =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No advice found.";

    return NextResponse.json({ advice });
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

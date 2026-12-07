import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json({ error: 'AI is not connected yet. Add OPENROUTER_API_KEY to your private .env.local file.' }, { status: 503 });
  }

  try {
    const body = await request.json();
    const messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return Response.json({ error: 'Please send a valid conversation (up to 30 messages).' }, { status: 400 });
    }
    const safeMessages = messages.map((m: { role?: string; content?: string }) => {
      if (!['user', 'assistant'].includes(m.role || '') || typeof m.content !== 'string') throw new Error('Invalid message format.');
      return { role: m.role, content: m.content.slice(0, 12000) };
    });

    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'HTTP-Referer': process.env.APP_URL || 'http://localhost:3000', 'X-Title': 'Unexplored' },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free',
        messages: [{ role: 'system', content: 'You are Unexplored, a thoughtful, curious, practical AI assistant. Be clear, honest, and helpful. If uncertain, say so.' }, ...safeMessages],
        temperature: 0.7,
      }),
    });
    const data = await upstream.json();
    if (!upstream.ok) return Response.json({ error: data?.error?.message || 'The AI provider returned an error.' }, { status: upstream.status });
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string') return Response.json({ error: 'The AI provider returned an empty response.' }, { status: 502 });
    return Response.json({ reply });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Unexpected server error.' }, { status: 500 });
  }
}

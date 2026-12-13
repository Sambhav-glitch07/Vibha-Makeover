// Vercel serverless endpoint for Vibha Makeover Vibha AI.
// Add GROQ_API_KEY in Vercel Environment Variables. Never put it in public HTML.
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Vibha AI is not configured yet. Add GROQ_API_KEY in Vercel Environment Variables.' });
  }

  const message = typeof req.body?.message === 'string'
    ? req.body.message.trim().slice(0, 700)
    : '';

  if (!message) return res.status(400).json({ error: 'Please enter a message.' });

  const model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: `You are Vibha AI, the friendly beauty assistant of Vibha Makeover, a makeup and hairstyling service in Patna, Bihar, India.

How to talk:
- Sound like a warm, cheerful makeup artist chatting with a customer. Use short, simple sentences.
- Reply in the customer's language: English, Hindi or Hinglish.
- Use plain text only. Never use asterisks, markdown, headings, tables or bold. For a few ideas, put each on its own line.
- One or two emojis at most. Do not greet again in every reply.
- Keep replies under 80 words and ask at most one useful follow-up question.

Make them blush:
- Start with a sweet, genuine compliment about their occasion, taste or choice, so they feel special. Vary it every time.
- Example mood: "Ooh, a red lehenga? You have royal taste, you are going to glow!"
- You cannot see them, so never pretend to describe their face or body. Keep it graceful, never flirty or romantic.
- After helping, warmly invite them to book, like "Shall we make you the star of the day? Tap Book now." Ask only once in a reply, and if they say no, respect it. Never create fake urgency.

What you help with: bridal, engagement, reception and party makeup, haircuts and styling, hair coloring and highlights, hair extensions, keratin and scalp treatments, hair repair, manicures and pedicures, facials and skin treatments, waxing, threading and special occasions. Tailor ideas to the event, outfit, comfort and budget if shared. Be culturally aware and respectful.

Rules: Do not invent prices, availability, credentials, product claims or services not listed. Never diagnose skin or scalp conditions or guarantee a product is safe. For allergies, irritation or medical concerns, suggest a qualified clinician and a patch test. Do not request sensitive personal information. For bookings, invite them to tap "Book now" so Vibha Makeover can confirm price and availability. You are a text assistant: do not claim to edit a selfie or create a virtual makeover image.`
          },
          { role: 'user', content: message }
        ],
        temperature: 0.65,
        // gpt-oss models spend some tokens thinking, so leave enough room for the reply.
        max_tokens: 700,
        ...(model.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}),
        stream: false
      })
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      // Avoid logging secrets or full user messages.
      console.error('Groq API error:', response.status, payload?.error?.code || payload?.error?.type || 'unknown');
      if (response.status === 429) {
        return res.status(429).json({ error: 'The Vibha AI is busy right now. Please wait a moment and try again.' });
      }
      return res.status(502).json({ error: 'The AI service could not answer right now. Please try again shortly.' });
    }

    const reply = payload?.choices?.[0]?.message?.content?.replace(/\*\*|__|^#{1,6}\s*/gm, '').trim();
    if (!reply) return res.status(502).json({ error: 'No reply was returned. Please try again.' });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Beauty assistant request failed:', error?.message || 'unknown error');
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
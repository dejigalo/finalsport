// Full pipeline: fetch odds → inject into prompt → call Grok API
// Requires ODDS_API_KEY and XAI_API_KEY

import { getOdds } from './odds';

const SYSTEM_PROMPT = `You are the Sports Super Bot. Generate a daily card in this exact JSON format based on the provided odds data. Follow Core 1 / Core 2 / Lottery structure with FanDuel Ontario preference when available.`;

export async function generateLiveCard(sportKeys: string[] = ['basketball_nba', 'icehockey_nhl', 'americanfootball_nfl']) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) throw new Error('XAI_API_KEY not set');

  // Fetch live odds for selected sports
  const oddsData: any[] = [];
  for (const sport of sportKeys) {
    try {
      const data = await getOdds(sport, 'us,ca', 'h2h');
      oddsData.push({ sport, data });
    } catch (e) {
      console.warn(`Failed to fetch ${sport}:`, e);
    }
  }

  const userMessage = `Today's odds data:\n${JSON.stringify(oddsData, null, 2)}\n\nGenerate today's ready-to-place daily card.`;

  const res = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'grok-4.7', // or current flagship
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
    }),
  });

  if (!res.ok) throw new Error(`Grok API error: ${res.status}`);
  const json = await res.json();
  const content = json.choices?.[0]?.message?.content || '';

  // Try to parse JSON from response
  try {
    const match = content.match(/\{[\s\S]*\}/);
    return match ? JSON.parse(match[0]) : { raw: content };
  } catch {
    return { raw: content };
  }
}

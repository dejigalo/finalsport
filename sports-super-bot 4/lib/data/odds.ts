// The Odds API client (free tier compatible)
// Sign up at https://the-odds-api.com for a free key (500 credits/month)

const BASE_URL = 'https://api.the-odds-api.com/v4';

export async function getSports() {
  const key = process.env.ODDS_API_KEY;
  if (!key) throw new Error('ODDS_API_KEY not set');
  const res = await fetch(`${BASE_URL}/sports?apiKey=${key}`);
  if (!res.ok) throw new Error(`Odds API error: ${res.status}`);
  return res.json();
}

export async function getOdds(sportKey: string, regions = 'us,ca', markets = 'h2h,spreads,totals') {
  const key = process.env.ODDS_API_KEY;
  if (!key) throw new Error('ODDS_API_KEY not set');
  const url = `${BASE_URL}/sports/${sportKey}/odds?apiKey=${key}&regions=${regions}&markets=${markets}&oddsFormat=american`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Odds API error: ${res.status}`);
  return res.json();
}

// Example sports keys: americanfootball_nfl, basketball_nba, icehockey_nhl, soccer_epl

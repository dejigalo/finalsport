// Placeholder clients — implement with free-tier keys when ready

export async function getOdds(sport: string) {
  // The Odds API
  // const res = await fetch(`https://api.the-odds-api.com/v4/sports/${sport}/odds?apiKey=${process.env.ODDS_API_KEY}&regions=us&markets=h2h,spreads,totals`);
  // return res.json();
  return { message: 'Odds client placeholder' };
}

export async function getInjuries(league: string) {
  // API-Sports
  // const res = await fetch(`https://v3.football.api-sports.io/injuries?league=${league}`, {
  //   headers: { 'x-apisports-key': process.env.API_SPORTS_KEY || '' }
  // });
  // return res.json();
  return { message: 'Injuries client placeholder' };
}

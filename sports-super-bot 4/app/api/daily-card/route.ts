import { NextResponse } from 'next/server';
import { generateLiveCard } from '@/lib/generate-live';

export async function GET() {
  const hasOddsKey = !!process.env.ODDS_API_KEY;
  const hasXaiKey = !!process.env.XAI_API_KEY;

  // Try live generation if both keys are set
  if (hasOddsKey && hasXaiKey) {
    try {
      const card = await generateLiveCard();
      return NextResponse.json(card);
    } catch (error) {
      console.error('Live generation failed:', error);
      // Fall through to demo
    }
  }

  // Demo card (works with zero keys)
  return NextResponse.json({
    date: new Date().toISOString().split('T')[0],
    source: hasOddsKey && hasXaiKey
      ? 'Live generation failed — showing demo'
      : 'Demo (set ODDS_API_KEY + XAI_API_KEY for live data)',
    cards: [
      {
        name: 'Core 1',
        unit: 1,
        odds: '-165',
        payout: '$40.15',
        legs: [
          {
            description: 'Top form ML',
            reasoning: 'Strong recent record + matchup edge',
            risks: 'None major',
          },
        ],
        overall_reasoning: 'Highest conviction play on the board',
        risks: 'Low',
      },
      {
        name: 'Core 2',
        unit: 1,
        odds: '+195',
        payout: '$73.75',
        legs: [
          {
            description: 'Value multi-leg',
            reasoning: 'Price exceeds model expectation',
            risks: 'One closer matchup',
          },
        ],
        overall_reasoning: 'Solid upside',
        risks: 'Moderate',
      },
    ],
    notes: 'Demo fallback. Live mode activates automatically when both API keys are present.',
  });
}

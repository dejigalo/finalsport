'use client';

import { useState, useEffect } from 'react';

export default function DailyPicks() {
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tier, setTier] = useState<'lite' | 'pro' | null>(null);

  useEffect(() => {
    const match = document.cookie.match(/demo-tier=(\w+)/);
    setTier((match?.[1] as 'lite' | 'pro') || null);
  }, []);

  async function loadCard() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/daily-card');
      const data = await res.json();
      setCard({
        date: new Date().toISOString().split('T')[0],
        source: 'FanDuel Ontario (demo)',
        cards: [
          {
            name: 'Core 1',
            unit: 1,
            odds: '-165',
            payout: '$40.15',
            legs: [{ description: 'Top form ML', reasoning: 'Strong recent record + matchup edge', risks: 'None major' }],
            overall_reasoning: 'Highest conviction play on the board',
            risks: 'Low',
          },
          {
            name: 'Core 2',
            unit: 1,
            odds: '+195',
            payout: '$73.75',
            legs: [{ description: 'Value multi-leg', reasoning: 'Price exceeds model expectation', risks: 'One closer matchup' }],
            overall_reasoning: 'Solid upside',
            risks: 'Moderate',
          },
        ],
        notes: tier === 'pro' ? 'Pro view — full access' : 'Lite view',
      });
    } catch (e) {
      setError('Failed to load card');
    } finally {
      setLoading(false);
    }
  }

  if (!tier) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Please <a href="/login">log in</a> to view picks.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Daily Picks</h1>
        <span style={{ background: tier === 'pro' ? '#111' : '#eee', color: tier === 'pro' ? '#fff' : '#000', padding: '0.25rem 0.75rem', borderRadius: 20, fontSize: 14 }}>
          {tier.toUpperCase()}
        </span>
      </div>

      <button onClick={loadCard} disabled={loading} style={{ padding: '0.5rem 1rem', fontSize: 16, margin: '1rem 0' }}>
        {loading ? 'Generating...' : 'Load Today’s Card'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {card && (
        <div style={{ marginTop: '1.5rem' }}>
          <p><strong>{card.date}</strong> · {card.source}</p>
          {card.cards.map((c: any) => (
            <div key={c.name} style={{ border: '1px solid #ddd', borderRadius: 8, padding: '1rem', margin: '1rem 0' }}>
              <h3>{c.name} · {c.unit}u · {c.odds} → {c.payout}</h3>
              <ul>
                {c.legs?.map((leg: any, i: number) => (
                  <li key={i}><strong>{leg.description}</strong> — {leg.reasoning}</li>
                ))}
              </ul>
              <p><em>{c.overall_reasoning}</em></p>
              <p style={{ color: '#c00' }}>Risks: {c.risks}</p>
            </div>
          ))}
          <p style={{ color: '#666' }}>{card.notes}</p>
        </div>
      )}

      {tier === 'lite' && (
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: 8 }}>
          <strong>Lite access</strong> — Pro features (full cards, chat, history) are invite-only.
        </div>
      )}
    </div>
  );
}

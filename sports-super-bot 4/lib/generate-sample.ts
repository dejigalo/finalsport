// Sample daily card generator (uses prompt structure)
// In production this calls Grok API with real odds data injected

import { readFileSync } from 'fs';
import path from 'path';

const prompt = readFileSync(path.join(__dirname, '../prompts/super-bot.md'), 'utf-8');

export function generateSampleCard(date = new Date().toISOString().split('T')[0]) {
  // Placeholder — replace with real Grok API call + live odds
  return {
    date,
    source: "FanDuel Ontario (sample)",
    performance_context: "Last 7 days: sample record",
    cards: [
      {
        name: "Core 1",
        unit: 1,
        odds: "-150",
        payout: "$41.67",
        legs: [
          { description: "Example strong ML", reasoning: "Strong form, key injury on other side", risks: "None major" }
        ],
        overall_reasoning: "High conviction based on form and matchup",
        risks: "Line movement possible"
      },
      {
        name: "Core 2",
        unit: 1,
        odds: "+180",
        payout: "$70.00",
        legs: [
          { description: "Example value leg", reasoning: "Better price than model", risks: "Closer matchup" }
        ],
        overall_reasoning: "Upside card",
        risks: "Higher variance"
      }
    ],
    notes: "Sample card — wire real odds + Grok API next. Total risk 2u."
  };
}

console.log(JSON.stringify(generateSampleCard(), null, 2));

'use client';

import { useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const tier = typeof document !== 'undefined' ? document.cookie.match(/demo-tier=(\w+)/)?.[1] : null;

  if (tier !== 'pro') {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Invite Only</h2>
        <p>Interactive chat is available to Pro users (invite-only).</p>
        <a href="/login">Back to login</a>
      </div>
    );
  }

  async function send() {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', content: 'Pro chat response. Ready to wire to Grok with user context.' }]);
      setLoading(false);
    }, 800);
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 700, margin: '0 auto', fontFamily: 'system-ui' }}>
      <h1>Personalized Chat</h1>
      <div style={{ border: '1px solid #ddd', borderRadius: 8, height: 400, overflowY: 'auto', padding: '1rem', marginBottom: '1rem' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ margin: '0.5rem 0', textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <strong>{msg.role === 'user' ? 'You' : 'Super Bot'}:</strong> {msg.content}
          </div>
        ))}
        {loading && <p>Thinking...</p>}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Ask for a personalized parlay..."
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button onClick={send} disabled={loading}>Send</button>
      </div>
    </div>
  );
}

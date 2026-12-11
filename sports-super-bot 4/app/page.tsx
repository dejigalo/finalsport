export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Sports Super Bot</h1>
      <p>Daily picks, personalized parlays, and performance tracking.</p>
      <nav style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <a href="/login">Login</a>
        <a href="/picks">Daily Picks</a>
        <a href="/chat">Chat (Pro)</a>
      </nav>
      <p style={{ color: '#666', marginTop: '2rem' }}>
        Full pipeline ready. Add API keys and real auth when you want to go live.
      </p>
    </main>
  );
}

import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch('/health'); // proxied to server:3001 by Vite
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) setHealth({ loading: false, data: json, error: null });
      } catch (e) {
        if (!cancelled) setHealth({ loading: false, data: null, error: String(e) });
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>CapstoneCodeMei</h1>
      <p>
        This is the minimal client scaffold. The API health endpoint is
        <code>/health</code> (proxied by Vite to the Express server).
      </p>

      <h2>API status</h2>
      {health.loading && <p>Loading...</p>}
      {health.error && <pre style={{ color: 'crimson' }}>{health.error}</pre>}
      {health.data && <pre>{JSON.stringify(health.data, null, 2)}</pre>}
    </div>
  );
}

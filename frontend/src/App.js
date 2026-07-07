import React, { useState } from 'react';
import { verifyClaim } from './services/verifyService';

function App() {
  const [claim, setClaim] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await verifyClaim(claim);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>VerifyIt</h1>
      <p>Paste a claim or article text to check its credibility.</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={claim}
          onChange={(e) => setClaim(e.target.value)}
          rows={5}
          style={{ width: '100%' }}
          placeholder="Paste a claim, headline, or article text..."
        />
        <button type="submit" disabled={loading || !claim.trim()}>
          {loading ? 'Checking...' : 'Verify'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {result && (
        <div style={{ marginTop: '1rem', padding: '1rem', border: '1px solid #ccc' }}>
          <strong>Verdict:</strong> {result.verdict} <br />
          <strong>Confidence:</strong> {result.confidence ?? 'N/A'} <br />
          {result.note && <em>{result.note}</em>}
        </div>
      )}
    </div>
  );
}

export default App;

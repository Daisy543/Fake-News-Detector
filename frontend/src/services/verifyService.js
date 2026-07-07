const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export async function verifyClaim(claim) {
  const response = await fetch(`${API_BASE_URL}/api/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ claim }),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

// Controller for handling claim verification requests.
// This is a stub — wire up to fact-check API / classifier / LLM once
// the detection approach is decided (see docs/decisions.md).

export const verifyClaim = async (req, res) => {
  const { claim } = req.body;

  if (!claim || typeof claim !== 'string') {
    return res.status(400).json({ error: 'A "claim" string is required in the request body.' });
  }

  // TODO: replace with real detection logic
  return res.json({
    claim,
    verdict: 'unverified',
    confidence: null,
    sources: [],
    note: 'Detection logic not yet implemented.',
  });
};

# Design Decisions

## Open: Detection Approach

We need to decide how the app determines whether a claim/article is likely fake, misleading, or true.

Options on the table:

1. **LLM reasoning** — send the claim to an LLM (e.g. Claude/OpenAI API) with a prompt asking it to reason about credibility, cross-reference known facts, and flag red flags (no sources, emotionally charged language, etc).
   - Pros: fast to build, flexible, handles novel claims well
   - Cons: no "confidence score" grounded in data, can hallucinate, costs per-request

2. **Trained ML classifier** — [friend] trains a model (e.g. on a labeled fake/real news dataset like LIAR or FakeNewsNet) that outputs a label + confidence score.
   - Pros: quantifiable accuracy, good portfolio piece for data science side, no external API cost per request
   - Cons: needs a labeled dataset, may not generalize to claims outside training distribution, slower to build

3. **Hybrid** — classifier gives a fast first-pass score, LLM explains reasoning and pulls in real-time fact-check sources (e.g. Google Fact Check Tools API) for anything ambiguous.
   - Pros: best of both, more defensible output
   - Cons: more moving parts, longer to build

**Decision:** _TBD — to be filled in after Kiara + [friend] discuss_

## Open: Data source for training/reference
- Considering: Google Fact Check Tools API, LIAR dataset, FakeNewsNet

## Architecture Overview (draft)
```
User submits claim/URL
      ↓
Backend (Express)
      ↓
   ├── Check Google Fact Check API for existing verdict
   ├── If classifier built: run through ML model
   └── If no match: send to LLM for reasoning
      ↓
Return verdict + confidence + sources
```

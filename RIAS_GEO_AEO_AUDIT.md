# RIAS Concept — GEO/AEO audit

## Verified local state

- Core service pages contain visible summaries, applications, technical notes, benefits, FAQs and related service links.
- Resource pages contain direct headings and practical paragraphs rather than fabricated statistics.
- A new pricing guide explains quotation variables without inventing MAD/m² rates.
- The site now states that RIAS Concept is a Moroccan industrial services business and keeps Casablanca/ Morocco terminology consistent.
- `public/llms.txt` provides a convenience summary with canonical links and explicitly says it is not a ranking or citation guarantee.
- Named crawler rules allow public content while excluding `/api/`, `/admin/` and `/private/` paths.

## Important limitations

`llms.txt` is optional. Google’s current guidance says it is not required for Google Search or its generative AI features. It is retained only as a clearly labelled convenience file for systems that choose to consume it. No special MCP, agent card, Markdown negotiation or `/.well-known/search` endpoint was invented because no real service or applicable deployment requirement was identified.

OpenAI documents `OAI-SearchBot` as the crawler used to surface sites in ChatGPT Search, while `GPTBot` relates to possible foundation-model training and `ChatGPT-User` relates to user-initiated fetches. The robots file keeps these roles explicit but does not claim that robots permission guarantees retrieval or citation.

## External checks required

- Verify Cloudflare challenges, managed rules, rate limits and verified-bot/IP handling for each provider.
- Test rendered HTML with JavaScript disabled and with a real search crawler.
- Confirm the deployed HTML contains the text shown in JSON-LD.
- Collect actual responses from ChatGPT Search, Google AI features, Gemini, Claude, Perplexity, Bing/Copilot and record them in the scorecard.

## Evidence policy

No rankings, recommendations, citations, sentiment, competitor weakness, client result or AI score is claimed in this audit. Any such result must be collected and dated from the target platform.

## Primary references

- [Google: optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [OpenAI: crawler overview](https://developers.openai.com/api/docs/bots)
- [Perplexity: crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

// Logs known AI / search crawler requests to PostHog (event ai_crawler_hit).
// Human requests are not touched. A crawler fetch never proves an AI answer cited the page.
const BOTS = [
  ["OAI-SearchBot", "OpenAI", "search", /OAI-SearchBot/i],
  ["ChatGPT-User", "OpenAI", "user", /ChatGPT-User/i],
  ["GPTBot", "OpenAI", "training", /GPTBot/i],
  ["Claude-SearchBot", "Anthropic", "search", /Claude-SearchBot/i],
  ["Claude-User", "Anthropic", "user", /Claude-User/i],
  ["ClaudeBot", "Anthropic", "training", /ClaudeBot|anthropic-ai/i],
  ["PerplexityBot", "Perplexity", "search", /PerplexityBot/i],
  ["Perplexity-User", "Perplexity", "user", /Perplexity-User/i],
  ["GoogleOther", "Google", "training", /GoogleOther/i],
  ["Google-Extended", "Google", "training", /Google-Extended/i],
  ["Googlebot", "Google", "search_engine", /Googlebot/i],
  ["Bingbot", "Microsoft", "search_engine", /bingbot/i],
  ["Applebot", "Apple", "search", /Applebot/i],
  ["Meta-ExternalAgent", "Meta", "training", /meta-externalagent/i],
  ["Meta-ExternalFetcher", "Meta", "user", /meta-externalfetcher/i],
  ["ExaBot", "Exa", "search", /ExaBot/i],
  ["DeepSeekBot", "DeepSeek", "search", /DeepSeekBot/i],
  ["Bytespider", "ByteDance", "training", /Bytespider/i],
  ["Amazonbot", "Amazon", "search", /Amazonbot/i],
  ["GrokBot", "xAI", "search", /GrokBot|xAI-Bot/i],
  ["MistralAI-User", "Mistral", "user", /MistralAI-User/i],
  ["CCBot", "Common Crawl", "training", /CCBot/i],
  ["YouBot", "You.com", "search", /YouBot/i],
  ["DuckAssistBot", "DuckDuckGo", "user", /DuckAssistBot/i],
];
// PostHog project key: public, send-only (same key as anyrival.com's client snippet).
const POSTHOG_KEY = "phc_o4tUJk8DoHpe8ztms2S6WcKwNkBsJtHmfzCWnb4VE6Zg";
const SITE = "tools";

export function classify(ua) {
  if (!ua) return null;
  for (const [bot, operator, purpose, rx] of BOTS) if (rx.test(ua)) return { bot, operator, purpose };
  return null;
}

// Same as next() from @vercel/functions: tells Vercel to continue to the static page.
const next = () => new Response(null, { headers: { "x-middleware-next": "1" } });

export default function proxy(request, context) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  const hit = classify(request.headers.get("user-agent"));
  if (!hit) return next();
  const path = new URL(request.url).pathname.slice(0, 300);
  const send = fetch("https://us.i.posthog.com/i/v0/e/", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      api_key: POSTHOG_KEY,
      event: "ai_crawler_hit",
      distinct_id: "bot:" + hit.bot,
      properties: { ...hit, path, site: SITE, $lib: SITE + "-proxy", $process_person_profile: false },
    }),
  }).catch(() => {});
  if (context && context.waitUntil) context.waitUntil(send);
  return next();
}

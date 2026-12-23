import { getSiteUrl } from "@/lib/siteUrl";

const PRIVATE_PATHS = [
  "/admin/",
  "/api/",
  "/profile",
  "/settings",
  "/onboarding",
  "/seller/orders",
  "/seller/payment",
];

// Bot AI & mesin pencari AI dinyatakan eksplisit agar katalog publik
// boleh dirayapi dan dikutip oleh Google AI, ChatGPT, Perplexity, Claude,
// Copilot/Bing, dan asisten AI lainnya.
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Bingbot",
  "DuckAssistBot",
  "cohere-ai",
];

export default function robots() {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

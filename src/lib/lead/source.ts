/** AI assistants that send visitors with a link. Matched against utm_source and the referrer's host. */
const AI_ASSISTANTS: [host: string, name: string][] = [
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["gemini.google.com", "gemini"],
  ["claude.ai", "claude"],
  ["copilot.microsoft.com", "copilot"],
];

const isHost = (host: string, domain: string) => host === domain || host.endsWith(`.${domain}`);

function hostOf(value?: string): string {
  if (!value) return "";
  try {
    return new URL(value.includes("://") ? value : `https://${value}`).hostname;
  } catch {
    return "";
  }
}

/** "Źródło" column in the leads sheet: google_ads / meta_ads / ai:<assistant> / utm:<source> / website. */
export function sourceOf(attr?: Record<string, string>): string {
  if (attr?.gclid || attr?.gbraid || attr?.wbraid) return "google_ads";
  if (attr?.fbclid) return "meta_ads";
  const hosts = [hostOf(attr?.utm_source), hostOf(attr?.referrer)];
  const ai = AI_ASSISTANTS.find(([domain]) => hosts.some((h) => isHost(h, domain)));
  if (ai) return `ai:${ai[1]}`;
  if (attr?.utm_source) return `utm:${attr.utm_source}`.slice(0, 60);
  return "website";
}

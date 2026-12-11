import { llmsTxt } from "@/lib/llms";

/** A plain summary of TORQIEVO for AI assistants and agents (llmstxt.org). */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

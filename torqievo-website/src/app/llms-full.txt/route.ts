import { llmsFullTxt } from "@/lib/llms";

/** Full plain-text details of TORQIEVO for AI assistants and agents. */
export function GET() {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

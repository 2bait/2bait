import { buildLlmsTxt } from "../../src/data/profile";

// Rendered once at build time into out/llms.txt (static export).
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

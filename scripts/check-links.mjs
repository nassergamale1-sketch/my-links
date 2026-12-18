// Requests every visible link from src/config/site.ts and reports broken ones.
import { learning, platforms, projects, socials, visible } from "../src/config/site.ts";

const urls = new Set(
  [...visible(socials), ...visible(platforms), ...visible(learning), ...projects.flatMap((p) => visible(p.links))]
    .map((l) => l.url)
    .filter((u) => u.startsWith("http")),
);

const results = await Promise.all(
  [...urls].map(async (url) => {
    try {
      // Render's free tier can take about a minute to wake up.
      const res = await fetch(url, { signal: AbortSignal.timeout(90_000) });
      await res.body?.cancel();
      // LinkedIn answers 999 to automated requests, so it needs a manual check.
      const state = res.ok ? "OK" : res.status === 999 ? "MANUAL" : "BROKEN";
      return { state, status: res.status, url };
    } catch (e) {
      return { state: "BROKEN", status: e.name, url };
    }
  }),
);

for (const r of results) console.log(r.state.padEnd(7), String(r.status).padEnd(5), r.url);
process.exitCode = results.some((r) => r.state === "BROKEN") ? 1 : 0;

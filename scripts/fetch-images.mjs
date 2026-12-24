// Downloads the generated photo bundle (three ~1 MB JS files, each holding
// base64 data-URIs for the site's images). Runs automatically on Netlify and
// Vercel at build time; run `node scripts/fetch-images.mjs` once after
// cloning locally. Never fails the deploy — if the bundle can't be fetched
// the site still builds and deploys, only the photos are missing.
import { writeFile, mkdir } from "node:fs/promises";

const BASE = "https://capello-assets-12r2.zai-ai.site/js";
const FILES = ["images-1.js", "images-2.js", "images-3.js"];

await mkdir(new URL("../js/", import.meta.url), { recursive: true });

let ok = 0;
for (const f of FILES) {
  try {
    const res = await fetch(`${BASE}/${f}`, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.text();
    if (!body.includes("CA_IMG")) throw new Error("unexpected content");
    await writeFile(new URL(`../js/${f}`, import.meta.url), body);
    console.log(`fetched js/${f} (${body.length} bytes)`);
    ok++;
  } catch (err) {
    console.warn(`WARN: could not fetch js/${f}: ${err.message}`);
  }
}

console.log(
  ok === FILES.length
    ? "photo bundle ready — site build complete"
    : "site will deploy, but photos may be missing — re-run later or see README (Swapping a photo)",
);
process.exit(0);

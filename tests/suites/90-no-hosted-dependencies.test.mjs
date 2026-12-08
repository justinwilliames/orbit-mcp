/**
 * Orbit has no website and no hosted service. GitHub is the front door.
 *
 * This suite fails if anything that ships, builds or documents Orbit points
 * back at the retired site or its hosting, or at a paid, licence or checkout
 * path. It reads the tree, so a reference that comes back is caught in CI.
 */

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SKIP_DIRS = new Set(["node_modules", ".git", ".mcpb-build", "tests", "dist"]);
const TEXT_EXT = new Set([".js", ".mjs", ".json", ".md", ".yml", ".yaml", ".txt", ".html", ".sh", ".ps1"]);

// Built from parts so this file does not match itself.
const RETIRED_SITE = new RegExp(["your", "orbit"].join("") + "\\.team", "i");
const HOSTING = new RegExp(["rail", "way"].join("") + "\\.app", "i");
const PAYMENT_PATH = new RegExp(
  ["api\\.stripe\\.com", "paddle\\.com", "lemonsqueezy", "ORBIT_LICEN[CS]E", "license_key", "checkout\\.session"].join("|"),
  "i"
);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name), out);
    } else if (TEXT_EXT.has(path.extname(entry.name)) && entry.name !== "package-lock.json") {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

const files = walk(ROOT);

describe("no hosted dependencies", () => {
  test("the tree is non-trivial", () => assert.ok(files.length > 100));

  test("nothing references the retired website", () => {
    const hits = files.filter((f) => RETIRED_SITE.test(fs.readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(ROOT, f)), []);
  });

  test("nothing references the retired hosting", () => {
    const hits = files.filter((f) => HOSTING.test(fs.readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(ROOT, f)), []);
  });

  test("no payment, checkout or licence-key path exists in server code", () => {
    const serverFiles = files.filter((f) => f.startsWith(path.join(ROOT, "server")) && f.endsWith(".js"));
    const hits = serverFiles.filter((f) => PAYMENT_PATH.test(fs.readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(ROOT, f)), []);
  });

  test("no build step fetches guides or courses from a server", () => {
    assert.equal(fs.existsSync(path.join(ROOT, "scripts", "fetch-guides.mjs")), false);
    assert.equal(fs.existsSync(path.join(ROOT, "scripts", "fetch-courses.mjs")), false);
  });

  test("the release workflow does not dispatch to another repository", () => {
    const wf = fs.readFileSync(path.join(ROOT, ".github", "workflows", "build-mcpb.yml"), "utf8");
    assert.doesNotMatch(wf, /repository_dispatch|\/dispatches|WEBSITE_DISPATCH/);
  });

  test("every guide has a markdown file under docs/guides", () => {
    const exp = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "guides-export.json"), "utf8"));
    for (const g of exp.guides) {
      assert.ok(fs.existsSync(path.join(ROOT, "docs", "guides", `${g.slug}.md`)), `missing docs/guides/${g.slug}.md`);
      assert.ok(g.canonicalUrl.endsWith(`/docs/guides/${g.slug}.md`), `${g.slug} canonicalUrl does not point at docs`);
    }
  });
});

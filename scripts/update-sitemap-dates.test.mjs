import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

const script = readFileSync(new URL("./update-sitemap-dates.mjs", import.meta.url), "utf8");
const route = "/projects/gaming/fortnite";

for (const dependency of [
	"components/projects/gaming/FortniteChapters.jsx",
	"data/data_for__fortnite.json",
	"public/gaming/fortnite/chapter-7/art.webp",
]) {
	test(`updates Fortnite when ${dependency} changes`, () => {
		const dir = mkdtempSync(join(tmpdir(), "sitemap-test-"));
		try {
			const write = (path, contents) => {
				mkdirSync(dirname(join(dir, path)), { recursive: true });
				writeFileSync(join(dir, path), contents);
			};
			const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: "ignore" });
			git("init");
			write("scripts/update-sitemap-dates.mjs", script);
			write("data/data_for__sitemap.json", JSON.stringify({ Pages: [
				{ href: route, lastUpdated: "2025-12-08", sitemapPriority: "0.80" },
				{ href: "/pigeon", lastUpdated: "2025-01-19", isPublic: false },
				{ href: "/other", lastUpdated: "2026-01-01" },
				{ href: "/no-priority", lastUpdated: "2026-01-01", sitemapPriority: null },
			] }, null, "\t") + "\n");
			write("public/sitemap.xml", "");
			write(dependency, "original");
			git("add", ".");
			git("-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "-m", "fixture");
			write(dependency, "changed");

			const run = (...args) => execFileSync(process.execPath, ["scripts/update-sitemap-dates.mjs", ...args], { cwd: dir, encoding: "utf8" });
			run("--generate-only");
			assert.equal(JSON.parse(readFileSync(join(dir, "data/data_for__sitemap.json"), "utf8")).Pages[0].lastUpdated, "2025-12-08");
			assert.match(readFileSync(join(dir, "public/sitemap.xml"), "utf8"), /2025-12-08T00:00:00\+00:00/);
			assert.match(run("--dry-run"), /Updated: \/projects\/gaming\/fortnite/);
			assert.equal(JSON.parse(readFileSync(join(dir, "data/data_for__sitemap.json"), "utf8")).Pages[0].lastUpdated, "2025-12-08");
			run();
			const pages = JSON.parse(readFileSync(join(dir, "data/data_for__sitemap.json"), "utf8")).Pages;
			const date = new Date().toISOString().slice(0, 10);
			assert.equal(pages[0].lastUpdated, date);
			assert.equal(pages[2].lastUpdated, "2026-01-01");
			const xml = readFileSync(join(dir, "public/sitemap.xml"), "utf8");
			assert.match(xml, new RegExp(`<loc>https://michaelgainford.dev${route}</loc>\\s*<lastmod>${date}T00:00:00\\+00:00</lastmod>\\s*<priority>0.80</priority>`));
			assert.doesNotMatch(xml, /\/pigeon/);
			assert.match(xml, /<loc>https:\/\/michaelgainford.dev\/no-priority<\/loc>\s*<lastmod>2026-01-01T00:00:00\+00:00<\/lastmod>\s*<\/url>/);
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
}

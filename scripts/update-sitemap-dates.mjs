// Updates dates for changed routes and their explicitly mapped dependencies.
// JSON is the source of truth; XML is generated from its public pages.
// Usage: npm run sitemap:update [-- --dry-run | --generate-only]
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://michaelgainford.dev";
const XML_PATH = "public/sitemap.xml";
const JSON_PATH = "data/data_for__sitemap.json";
const dryRun = process.argv.includes("--dry-run");
const generateOnly = process.argv.includes("--generate-only");

const now = new Date();
const date = now.toISOString().slice(0, 10);
const status = generateOnly ? [] : execSync("git status --porcelain -z --untracked-files=all", { encoding: "utf8" }).split("\0");
const changed = [];
for (let i = 0; i < status.length && status[i]; i++) {
	const entry = status[i];
	changed.push(entry.slice(3));
	if (entry.slice(0, 2).includes("R") || entry.slice(0, 2).includes("C")) {
		changed.push(status[++i]);
	}
}

// Route groups "(x)" are dropped. Dynamic segments "[x]" resolve to their parent route,
// and every sitemap entry beneath that parent is refreshed too.
const toRoute = (file) => {
	const segments = file.replace(/^app\//, "").split("/").slice(0, -1)
		.filter((segment) => !/^\(.*\)$/.test(segment));
	const dynamicIndex = segments.findIndex((segment) => segment.startsWith("["));
	const kept = dynamicIndex === -1 ? segments : segments.slice(0, dynamicIndex);
	return "/" + kept.join("/");
};

const jsonData = JSON.parse(readFileSync(JSON_PATH, "utf8"));
const jsonPaths = new Set(jsonData.Pages.map(p => p.href));

const appFiles = changed.filter((file) => file.startsWith("app/") && /\.(jsx?|tsx?|mdx?)$/.test(file));
const routes = [...new Set(appFiles.map(toRoute))];
const dynamicParents = [...new Set(
	appFiles.filter((file) => file.includes("/[")).map(toRoute)
)];
for (const parent of dynamicParents) {
	const prefix = `${parent}/`;
	const childPaths = [...jsonPaths].filter((path) => path.startsWith(prefix));
	for (const path of childPaths) if (!routes.includes(path)) routes.push(path);
}
const dependencies = {
	"/projects/gaming/fortnite": [
		"components/projects/gaming/FortniteChapters.jsx",
		"data/data_for__fortnite.json",
		"public/gaming/fortnite/",
	],
};
for (const [route, paths] of Object.entries(dependencies)) {
	if (changed.some((file) => paths.some((path) =>
		path.endsWith("/") ? file.startsWith(path) : file === path
	)) && !routes.includes(route)) routes.push(route);
}

const updated = [];
const missing = [];

for (const route of routes) {
	const page = jsonData.Pages.find(p => p.href === route);
	if (!page) {
		missing.push(route);
		continue;
	}
	page.lastUpdated = date;
	updated.push(route);
}

const generateXml = (pages) => {
	const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;")
		.replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
	const publicPages = pages.filter(p => p.isPublic !== false);
	const urls = publicPages
		.map(p => {
			const loc = p.href === "/" ? `${SITE}/` : `${SITE}${p.href}`;
			const lastmod = `${p.lastUpdated}T00:00:00+00:00`;
			const priority = p.sitemapPriority === null
				? ""
				: `\n\t\t<priority>${p.sitemapPriority ?? "0.64"}</priority>`;
			return `\t<url>\n\t\t<loc>${escapeXml(loc)}</loc>\n\t\t<lastmod>${lastmod}</lastmod>${priority}\n\t</url>`;
		})
		.join("\n");
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

if (!dryRun) {
	if (!generateOnly) writeFileSync(JSON_PATH, JSON.stringify(jsonData, null, "\t") + "\n");
	writeFileSync(XML_PATH, generateXml(jsonData.Pages));
}

console.log(`${dryRun ? "[dry run] " : ""}Updated: ${updated.join(", ") || "none"}`);
if (missing.length > 0) console.log(`No sitemap entry (add manually if it's a public page): ${missing.join(", ")}`);

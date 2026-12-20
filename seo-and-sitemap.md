# SEO and Sitemap

## Goals

- Ensure each route has clear metadata.
- Keep sitemap current with live routes.
- Prevent broken links and indexing surprises.

## Metadata Checklist

- [ ] Title is unique and descriptive.
- [ ] Description matches page content.
- [ ] Canonical URL is correct when needed.
- [ ] Social preview fields are set where relevant.

## Sitemap Workflow

1. Maintain `data/data_for__sitemap.json` as the source for page dates and
   sitemap entries. Set `isPublic` to `false` for tracked pages that should
   not appear in the XML sitemap.
2. Set `lastUpdated` to the actual date of the page's most recent meaningful
   change. The maintenance tracker reads this date directly from the JSON.
3. Run `npm run sitemap:update` to update dates for changed route files and
   explicitly mapped dependencies, and regenerate `public/sitemap.xml`.
   Use `npm run sitemap:update -- --dry-run` to preview date changes.
4. Review the dates before publishing. The script does not infer every
   component, data or asset dependency, and only examines uncommitted changes.
   Update dates manually when needed, then rerun the script.
5. Verify no stale or broken route entries.

The generated XML uses `sitemapPriority` when specified, otherwise `0.64`;
set it to `null` to omit the priority element.
The existing Fortnite component, data and image directory are mapped as
dependencies in the update script. `npm run build` also regenerates the XML
from JSON without changing page dates.

## Verification

- Check key routes in browser.
- Confirm sitemap URLs resolve.
- Run link checks if available.

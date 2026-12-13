"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import DevResourcesDataJSON from "@/data/data_for__devresources.json";

const resourcesData = DevResourcesDataJSON.DevResources;
const allTags = Array.from(new Set(resourcesData.flatMap((resource) => resource.tags))).sort((a, b) =>
  a.localeCompare(b)
);

const sortOptions = [
  { label: "A-Z", value: "alpha-asc" },
  { label: "Z-A", value: "alpha-desc" },
  { label: "Featured First", value: "featured" },
];

export default function Component_DevResourcesGrid() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTags, setActiveTags] = useState([]);
  const [tagMatchMode, setTagMatchMode] = useState("or");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const filteredResources = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let resources = [...resourcesData];

    if (query) {
      resources = resources.filter((resource) => {
        return (
          resource.name.toLowerCase().includes(query) ||
          resource.description.toLowerCase().includes(query) ||
          resource.tags.some((tag) => tag.toLowerCase().includes(query))
        );
      });
    }

    if (activeTags.length > 0) {
      resources = resources.filter((resource) =>
        tagMatchMode === "and"
          ? activeTags.every((tag) => resource.tags.includes(tag))
          : activeTags.some((tag) => resource.tags.includes(tag))
      );
    }

    if (featuredOnly) {
      resources = resources.filter((resource) => resource.featured);
    }

    if (sortBy === "alpha-asc") {
      resources.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "alpha-desc") {
      resources.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortBy === "featured") {
      resources.sort((a, b) => {
        if (a.featured === b.featured) {
          return a.name.localeCompare(b.name);
        }

        return a.featured ? -1 : 1;
      });
    }

    return resources;
  }, [searchTerm, activeTags, tagMatchMode, featuredOnly, sortBy]);

  return (
    <div className="w-full space-y-8 pt-4 md:pt-6 lg:pt-10">

      <section>
        <div className="rounded-2xl border border-teal-400/20 bg-linear-to-br from-teal-950/80 to-black/85 p-5 shadow-card-xl lg:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xxs uppercase tracking-em-18 text-teal-200/80">Resource Explorer</p>
            <button
              type="button"
              onClick={() => setFeaturedOnly((state) => !state)}
              className={`rounded-full border px-4 py-2 text-xxs uppercase tracking-em-14 transition-all ${
                featuredOnly
                  ? "border-amber-300/50 bg-amber-500/15 text-amber-200"
                  : "border-teal-400/30 bg-black/50 text-teal-200 hover:border-teal-300/50"
              }`}
            >
              {featuredOnly ? "Featured Only: On" : "Featured Only: Off"}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_auto]">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, description, or tag"
              className="w-full rounded-md border border-teal-400/25 bg-black/60 px-3 py-2 text-sm text-slate-100 outline-none transition-all focus:border-teal-300"
            />
            <div className="relative rounded-md border border-teal-400/25 bg-black/60 focus-within:border-teal-300">
              <select
                aria-label="Sort resources"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="block w-full appearance-none rounded-md bg-transparent px-3 py-2 pr-10 text-sm text-slate-100 outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          <details className="group/tags mt-4 rounded-md border border-teal-400/25 bg-black/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2 text-sm text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
              <span>
                Filter by tags {activeTags.length > 0 && `(${activeTags.length} selected${activeTags.length > 1 ? `, ${tagMatchMode.toUpperCase()}` : ""})`}
              </span>
              <svg aria-hidden="true" className="h-4 w-4 transition-transform group-open/tags:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <div className="border-t border-teal-400/20 p-3">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                <fieldset>
                  <legend className="mb-2 text-xs text-teal-200/80">Match selected tags</legend>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-teal-100">
                      <input
                        type="radio"
                        name="tag-match-mode"
                        value="or"
                        checked={tagMatchMode === "or"}
                        onChange={() => setTagMatchMode("or")}
                        className="accent-teal-400"
                      />
                      Any (OR)
                    </label>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-teal-100">
                      <input
                        type="radio"
                        name="tag-match-mode"
                        value="and"
                        checked={tagMatchMode === "and"}
                        onChange={() => setTagMatchMode("and")}
                        className="accent-teal-400"
                      />
                      All (AND)
                    </label>
                  </div>
                </fieldset>
                {activeTags.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTags([])}
                    className="text-xs text-teal-200 underline hover:text-teal-100"
                  >
                    Clear tags
                  </button>
                )}
              </div>
              <div className="grid max-h-60 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
                {allTags.map((tag) => (
                  <label key={tag} className="flex cursor-pointer items-center gap-2 text-sm text-teal-100">
                    <input
                      type="checkbox"
                      checked={activeTags.includes(tag)}
                      onChange={() =>
                        setActiveTags((tags) =>
                          tags.includes(tag) ? tags.filter((selected) => selected !== tag) : [...tags, tag]
                        )
                      }
                      className="accent-teal-400"
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>
          </details>
        </div>
      </section>

      <section className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filteredResources.map((resource, index) => (
          <article
            key={`${resource.slug}-${resource.name}-${index}`}
            className="group grid row-span-5 grid-rows-subgrid overflow-visible rounded-xl border border-teal-500/20 bg-black/45 p-4 lg:p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/40 hover:shadow-card-lg"
          >
            <div className="flex min-h-9 items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-100">{resource.name}</h3>
              {resource.featured && (
                <span className="rounded-full border border-amber-300/40 bg-amber-500/10 px-2 py-1 text-xxs uppercase tracking-widest text-amber-200">
                  featured
                </span>
              )}
            </div>

            <div className="relative overflow-hidden rounded-lg border border-teal-400/15 bg-black/60">
              <Image
                src={resource.screenshot}
                alt={resource.name}
                className="aspect-4/3 h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                height={320}
                width={600}
                priority={index < 4}
              />
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-300">{resource.description}</p>

            <div className="mt-4 flex flex-wrap items-start content-start gap-1.5">
              {resource.tags.map((tag) => (
                <span
                  className="rounded-full border border-teal-500/25 bg-teal-500/10 px-2 py-1 text-xxs uppercase tracking-widest text-teal-200/85"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block w-full rounded-md border border-teal-400/30 bg-teal-700/70 px-4 py-2 text-center text-xs font-semibold uppercase tracking-em-14 text-white transition-colors duration-200 hover:bg-teal-600"
            >
              Visit Resource
            </a>
          </article>
        ))}
      </section>

      {filteredResources.length === 0 && (
        <div className="rounded-lg border border-teal-400/25 bg-teal-500/10 p-6 text-center text-sm text-teal-100">
          No resources match those filters. Try clearing search or changing your filters.
        </div>
      )}
    </div>
  );
}

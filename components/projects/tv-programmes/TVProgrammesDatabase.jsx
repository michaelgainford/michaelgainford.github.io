"use client";

import { useMemo, useState } from "react";
import TVProgrammeData from "@/data/data_for__tv-programmes.json";

const programmes = [...TVProgrammeData.Programmes].sort((left, right) =>
	left.title.localeCompare(right.title)
);
const featuredProgrammes = programmes.filter((programme) => programme.featured);
const statusLabels = {
	all: "All Programmes",
	watched: "Watched",
	watching: "Watching",
	watchlist: "Watchlist",
};
const selectStyles = "w-full appearance-none rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3 pr-12 text-sm text-slate-100 outline-none transition-all focus:border-fuchsia-300/40 focus:ring-2 focus:ring-fuchsia-300/10";

function yearRange(programme) {
	return programme.lastYear && programme.lastYear !== programme.firstYear
		? `${programme.firstYear}-${programme.lastYear}`
		: `${programme.firstYear}${programme.lastYear ? "" : "+"}`;
}

function ProgrammeCard({ programme }) {
	return (
		<a
			href={programme.imdbUrl}
			target="_blank"
			rel="noreferrer"
			className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/65 shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-200/25 hover:bg-slate-900"
		>
			<div className="relative flex aspect-4/3 items-center justify-center overflow-hidden p-5 text-center" style={{ background: programme.posterGradient }}>
				<span aria-hidden="true" className="absolute inset-0 bg-slate-950/25" />
				<span aria-hidden="true" className="absolute -right-8 -top-10 size-32 rounded-full border border-white/15" />
				<span aria-hidden="true" className="absolute -bottom-14 -left-10 size-40 rounded-full border border-white/10" />
				<span className="relative text-5xl font-black tracking-[-0.08em] text-white/90 drop-shadow-lg">
					{programme.title.split(" ").slice(0, 2).map((word) => word[0]).join("")}
				</span>
				<span className="absolute right-3 top-3 rounded-full bg-slate-950/65 px-2.5 py-1 text-xxs uppercase tracking-wide text-slate-100 backdrop-blur-sm">
					{yearRange(programme)}
				</span>
			</div>
			<div className="flex flex-1 flex-col p-4">
				<div className="mb-3 flex items-center justify-between gap-3">
					<span className="rounded-full bg-white/5 px-2.5 py-1 text-micro uppercase tracking-wider text-fuchsia-100">{programme.genre}</span>
					<span className="text-micro uppercase tracking-wider text-slate-500">{statusLabels[programme.status]}</span>
				</div>
				<h3 className="text-base font-semibold leading-6 text-slate-100">{programme.title}</h3>
				<p className="mt-2 line-clamp-3 flex-1 text-xs leading-5 text-slate-400">{programme.description}</p>
				<div className="mt-4 grid grid-cols-3 border-t border-white/8 pt-3 text-center text-micro uppercase tracking-wide text-slate-500">
					<span>{programme.seasons} {programme.seasons === 1 ? "season" : "seasons"}</span>
					<span className="border-x border-white/8">{programme.episodes} eps</span>
					<span className="truncate px-1">{programme.network}</span>
				</div>
			</div>
		</a>
	);
}

export default function TVProgrammesDatabase() {
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedGenre, setSelectedGenre] = useState("All");
	const [selectedStatus, setSelectedStatus] = useState("all");
	const [featuredIndex, setFeaturedIndex] = useState(0);
	const genres = useMemo(
		() => ["All", ...new Set(programmes.map((programme) => programme.genre).sort())],
		[]
	);
	const filteredProgrammes = useMemo(() => {
		const query = searchTerm.trim().toLowerCase();

		return programmes.filter((programme) => {
			const matchesSearch =
				query.length === 0 ||
				programme.title.toLowerCase().includes(query) ||
				programme.network.toLowerCase().includes(query);
			const matchesGenre = selectedGenre === "All" || programme.genre === selectedGenre;
			const matchesStatus = selectedStatus === "all" || programme.status === selectedStatus;

			return matchesSearch && matchesGenre && matchesStatus;
		});
	}, [searchTerm, selectedGenre, selectedStatus]);
	const featured = featuredProgrammes[featuredIndex] ?? programmes[0];

	return (
		<>
			<div className="mb-8 grid gap-4 sm:grid-cols-3">
				{["watched", "watching", "watchlist"].map((status) => (
					<div key={status} className="rounded-2xl border border-white/8 bg-slate-950/35 p-4 text-center">
						<p className="text-2xl font-semibold text-fuchsia-100">{programmes.filter((programme) => programme.status === status).length}</p>
						<p className="mt-1 text-xxs uppercase tracking-em-18 text-slate-400">{statusLabels[status]}</p>
					</div>
				))}
			</div>

			<section className="mb-8 grid overflow-hidden rounded-2xl border border-white/8 bg-slate-950/45 shadow-2xl shadow-black/20 lg:grid-cols-[minmax(240px,0.7fr)_minmax(0,1.3fr)]">
				<div className="relative flex min-h-72 items-center justify-center overflow-hidden p-8" style={{ background: featured.posterGradient }}>
					<span aria-hidden="true" className="absolute inset-0 bg-slate-950/30" />
					<span className="relative text-7xl font-black tracking-[-0.1em] text-white/90 drop-shadow-xl">
						{featured.title.split(" ").slice(0, 2).map((word) => word[0]).join("")}
					</span>
					<span className="absolute left-4 top-4 rounded-full bg-slate-950/65 px-3 py-1 text-xxs uppercase tracking-em-18 text-fuchsia-100 backdrop-blur-sm">Featured Programme</span>
				</div>
				<div className="flex flex-col justify-between gap-6 p-6 lg:p-8">
					<div>
						<div className="mb-3 flex flex-wrap gap-2 text-xxs uppercase tracking-wide text-slate-300">
							<span className="rounded-full bg-white/5 px-3 py-1">{featured.genre}</span>
							<span className="rounded-full bg-white/5 px-3 py-1">{yearRange(featured)}</span>
							<span className="rounded-full bg-white/5 px-3 py-1">{featured.network}</span>
						</div>
						<h2 className="text-2xl font-semibold tracking-wide text-slate-100 lg:text-3xl">{featured.title}</h2>
						<p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">{featured.description}</p>
					</div>
					<div className="flex items-center justify-between gap-4">
						<div className="flex gap-2">
							{featuredProgrammes.map((programme, index) => (
								<button
									key={programme.id}
									type="button"
									onClick={() => setFeaturedIndex(index)}
									aria-label={`Feature ${programme.title}`}
									className={`h-2.5 rounded-full transition-all ${index === featuredIndex ? "w-7 bg-fuchsia-300" : "w-2.5 bg-slate-600 hover:bg-slate-400"}`}
								/>
							))}
						</div>
						<a href={featured.imdbUrl} target="_blank" rel="noreferrer" className="rounded-full border border-fuchsia-200/20 bg-fuchsia-300/10 px-4 py-2 text-xxs uppercase tracking-em-18 text-fuchsia-100 transition hover:bg-fuchsia-300/20">
							View on IMDb
						</a>
					</div>
				</div>
			</section>

			<section className="border-t border-white/8 pt-7" aria-labelledby="programme-library-heading">
				<div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
					<h2 id="programme-library-heading" className="text-sm font-semibold uppercase tracking-em-18 text-slate-200 lg:text-base">Programme Library</h2>
					<span className="w-fit rounded-full bg-white/5 px-3 py-1.5 text-xxs uppercase tracking-wide text-slate-300">Visible: {filteredProgrammes.length}</span>
				</div>
				<div className="mb-7 grid gap-3 md:grid-cols-3">
					<input
						type="search"
						value={searchTerm}
						onChange={(event) => setSearchTerm(event.target.value)}
						placeholder="Search title or network"
						aria-label="Search TV programmes"
						className="rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-fuchsia-300/40 focus:ring-2 focus:ring-fuchsia-300/10"
					/>
					<div className="relative">
						<select value={selectedGenre} onChange={(event) => setSelectedGenre(event.target.value)} className={selectStyles} aria-label="Filter by genre">
							{genres.map((genre) => <option key={genre} value={genre}>{genre === "All" ? "All Genres" : genre}</option>)}
						</select>
						<span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">⌄</span>
					</div>
					<div className="relative">
						<select value={selectedStatus} onChange={(event) => setSelectedStatus(event.target.value)} className={selectStyles} aria-label="Filter by status">
							{Object.entries(statusLabels).map(([status, label]) => <option key={status} value={status}>{label}</option>)}
						</select>
						<span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">⌄</span>
					</div>
				</div>
				{filteredProgrammes.length > 0 ? (
					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
						{filteredProgrammes.map((programme) => <ProgrammeCard key={programme.id} programme={programme} />)}
					</div>
				) : (
					<p className="rounded-xl border border-white/8 bg-slate-950/35 p-6 text-center text-sm text-slate-300">No programmes match your current filters.</p>
				)}
			</section>
		</>
	);
}

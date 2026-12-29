"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { featuredMovies, getAverageMigacriticScore, watchedMovies } from "@/variables/ProjectMovies";
const watchedMoviesScrollStyles = "max-xl:grid-flow-col max-xl:auto-cols-max max-xl:justify-start max-xl:overflow-x-scroll max-xl:snap-x max-xl:snap-mandatory";
const watchedMoviesGridStyles = "xl:gap-x-12 xl:grid-cols-5 2xl:grid-cols-6 3xl:grid-cols-8 4xl:grid-cols-10 5xl:grid-cols-12";
const watchedMoviesSharedStyles = "grid w-full gap-x-4 gap-y-0 no-scrollbar";
const watchedMoviesCombinedStyles = `${watchedMoviesSharedStyles} ${watchedMoviesScrollStyles} ${watchedMoviesGridStyles}`;
const numberFormatter = new Intl.NumberFormat("en-GB");
const PLACEHOLDER_IMAGE = "/placeholder-files/square-template.webp";
const ageRatingSortOrder = ["PG", "12", "15", "18", "NR"];
const selectStyles = "w-full appearance-none rounded-xl border border-white/10 bg-slate-900/55 px-4 py-3 pr-12 text-sm text-slate-100 outline-none transition-all focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/10";
const sortByDateWatched = (direction) => (a, b) => {
	const dateA = a.dateWatched ? Date.parse(a.dateWatched) : Number.NaN;
	const dateB = b.dateWatched ? Date.parse(b.dateWatched) : Number.NaN;
	const hasDateA = Number.isFinite(dateA);
	const hasDateB = Number.isFinite(dateB);

	if (!hasDateA && !hasDateB) return a.title.localeCompare(b.title);
	if (!hasDateA) return 1;
	if (!hasDateB) return -1;

	return direction * (dateA - dateB) || a.title.localeCompare(b.title);
};

const sortOptions = {
	"title-asc": (a, b) => a.title.localeCompare(b.title),
	"watched-desc": sortByDateWatched(-1),
	"watched-asc": sortByDateWatched(1),
	"year-desc": (a, b) => b.year - a.year,
	"duration-desc": (a, b) => b.duration - a.duration,
	"rating-desc": (a, b) => {
		const scoreA = getAverageMigacriticScore(a);
		const scoreB = getAverageMigacriticScore(b);

		if (scoreA === null && scoreB === null) return 0;
		if (scoreA === null) return 1;
		if (scoreB === null) return -1;

		return scoreB - scoreA;
	},
	"rating-asc": (a, b) => {
		const scoreA = getAverageMigacriticScore(a);
		const scoreB = getAverageMigacriticScore(b);

		if (scoreA === null && scoreB === null) return 0;
		if (scoreA === null) return 1;
		if (scoreB === null) return -1;

		return scoreA - scoreB;
	},
};

export default function Component_MoviesWatched() {
	const scrollContainerRef = useRef(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedGenre, setSelectedGenre] = useState("All");
	const [selectedAgeRatings, setSelectedAgeRatings] = useState([]);
	const [sortBy, setSortBy] = useState("title-asc");
	const [failedImages, setFailedImages] = useState(new Set());
	const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

	const genres = useMemo(
		() => ["All", ...new Set(watchedMovies.map((movie) => movie.genre).sort((a, b) => a.localeCompare(b)))],
		[]
	);

	const ageRatings = useMemo(
		() =>
			Array.from(new Set(watchedMovies.map((movie) => movie.ageRating || "NR"))).sort((leftRating, rightRating) => {
				const leftIndex = ageRatingSortOrder.indexOf(leftRating);
				const rightIndex = ageRatingSortOrder.indexOf(rightRating);

				if (leftIndex !== -1 && rightIndex !== -1) {
					return leftIndex - rightIndex;
				}

				if (leftIndex !== -1) {
					return -1;
				}

				if (rightIndex !== -1) {
					return 1;
				}

				return leftRating.localeCompare(rightRating);
			}),
		[]
	);

	const handleAgeRatingToggle = (rating) => {
		setSelectedAgeRatings((previous) => {
			if (previous.includes(rating)) {
				return previous.filter((item) => item !== rating);
			}

			return [...previous, rating];
		});
	};

	const filteredMovies = useMemo(() => {
		const query = searchTerm.trim().toLowerCase();

		return watchedMovies
			.filter((movie) => {
				const matchesSearch =
					query.length === 0 ||
					movie.title.toLowerCase().includes(query) ||
					movie.genre.toLowerCase().includes(query);

				const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
				const movieAgeRating = movie.ageRating || "NR";
				const matchesAgeRating = selectedAgeRatings.length === 0 || selectedAgeRatings.includes(movieAgeRating);

				return matchesSearch && matchesGenre && matchesAgeRating;
			})
			.sort(sortOptions[sortBy]);
	}, [searchTerm, selectedGenre, selectedAgeRatings, sortBy]);

	const averageDuration = useMemo(() => {
		if (filteredMovies.length === 0) {
			return 0;
		}

		const totalDuration = filteredMovies.reduce((acc, movie) => acc + movie.duration, 0);
		return Math.round(totalDuration / filteredMovies.length);
	}, [filteredMovies]);

	const scrollLeft = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({ left: -240, behavior: 'smooth' });
		}
	};

	const scrollRight = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({ left: 240, behavior: 'smooth' });
		}
	};

	return (
		<section className="relative w-full max-w-full overflow-hidden border-t border-white/8 pt-7" id="watched-movies">
			<div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<h2 className="text-sm font-semibold uppercase tracking-em-18 text-slate-200 lg:text-base">Watched Movies</h2>
				<div className="flex flex-wrap gap-2 text-xxs uppercase tracking-wide text-slate-300 sm:justify-end">
					<span className="rounded-full bg-white/5 px-3 py-1.5">Visible: {numberFormatter.format(filteredMovies.length)}</span>
					<span className="hidden rounded-full bg-white/5 px-3 py-1.5 sm:inline-block">Genres: {genres.length - 1}</span>
					<span className="hidden rounded-full bg-white/5 px-3 py-1.5 sm:inline-block">Avg: {averageDuration} mins</span>
				</div>
			</div>

			<div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
				<input
					type="text"
					value={searchTerm}
					onChange={(event) => setSearchTerm(event.target.value)}
					placeholder="Search title or genre"
					className="rounded-xl border border-white/10 bg-slate-900/55 px-4 py-3 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-500 focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/10"
				/>
				<div className="relative">
					<select
						value={selectedGenre}
						onChange={(event) => setSelectedGenre(event.target.value)}
						className={selectStyles}
					>
						{genres.map((genre) => (
							<option key={genre} value={genre}>{genre}</option>
						))}
					</select>
					<svg
						className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</div>
				<div className="relative">
					<select
						value={sortBy}
						onChange={(event) => setSortBy(event.target.value)}
						className={selectStyles}
					>
						<option value="title-asc">Sort: Title (A-Z)</option>
						<option value="watched-desc">Sort: Date Watched (Newest)</option>
						<option value="watched-asc">Sort: Date Watched (Oldest)</option>
						<option value="year-desc">Sort: Release Year (Newest)</option>
						<option value="duration-desc">Sort: Longest First</option>
						<option value="rating-desc">Sort: Rating (High to Low)</option>
						<option value="rating-asc">Sort: Rating (Low to High)</option>
					</select>
					<svg
						className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</div>
			</div>

			<div className="mb-6">
				<button
					type="button"
					onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
					className="mb-3 flex w-full items-center justify-between rounded-md border border-slate-700/80 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 transition-all hover:border-slate-500 lg:hidden"
					aria-expanded={showAdvancedFilters}
				>
					<span>Age Rating Filter</span>
					<svg
						className={`h-4 w-4 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`}
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</button>

				<div className={`rounded-xl bg-slate-900/35 p-4 ring-1 ring-inset ring-white/7 ${showAdvancedFilters ? 'block' : 'hidden'} lg:block`}>
					<div className="mb-2 flex items-center justify-between gap-3">
						<p className="text-xxs uppercase tracking-em-14 text-slate-300">Age Rating Filter</p>
						<button
							type="button"
							onClick={() => setSelectedAgeRatings([])}
							className="rounded-md border border-slate-600/80 px-2 py-1 text-xxs uppercase tracking-wide text-slate-300 transition-all hover:border-slate-500 hover:text-slate-200"
						>
							Clear
						</button>
					</div>
					<div className="flex flex-wrap gap-2">
						{ageRatings.map((rating) => {
							const isSelected = selectedAgeRatings.includes(rating);

							return (
								<label key={rating} className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs uppercase tracking-wide transition-all ${isSelected ? "bg-amber-300/15 text-amber-100 ring-1 ring-inset ring-amber-200/25" : "bg-white/5 text-slate-300 ring-1 ring-inset ring-white/8 hover:bg-white/10"}`}>
									<input
										type="checkbox"
										checked={isSelected}
										onChange={() => handleAgeRatingToggle(rating)}
										className="h-3.5 w-3.5 accent-amber-300"
									/>
									<span>{rating}</span>
								</label>
							);
						})}
					</div>
				</div>
			</div>

			<div className="relative">
				<button
					onClick={scrollLeft}
					type="button"
					className="absolute left-3 top-[calc(50%-1rem)] -translate-y-1/2 z-20 cursor-pointer rounded-full bg-slate-800/90 p-3 text-slate-100 shadow-lg ring-1 ring-inset ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-slate-700 xl:hidden"
					aria-label="Scroll left"
				>
					<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
						<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
					</svg>
				</button>

				<button
					onClick={scrollRight}
					type="button"
					className="absolute right-3 top-[calc(50%-1rem)] -translate-y-1/2 z-20 cursor-pointer rounded-full bg-slate-800/90 p-3 text-slate-100 shadow-lg ring-1 ring-inset ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-slate-700 xl:hidden"
					aria-label="Scroll right"
				>
					<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
						<path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
					</svg>
				</button>

			<div ref={scrollContainerRef} className={watchedMoviesCombinedStyles}>
			{filteredMovies.map((movie, id) => (
				<a
					key={id}
					href={movie.imdb_url}
					target="_blank"
					rel="noreferrer"
					className="group relative mb-10 grid w-52 shrink-0 cursor-pointer row-span-3 grid-rows-subgrid gap-y-0 snap-center snap-always overflow-hidden rounded-xl border border-white/10 bg-slate-900/70 text-light_colour shadow-lg shadow-black/15 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-amber-200/20 hover:bg-slate-800/85 hover:shadow-xl hover:shadow-black/25 max-xl:mr-4 xl:w-auto xl:max-w-50 2xl:max-w-50"
				>
					<div className="relative w-full max-w-full movie-poster bg-black aspect-2/3">
						<Image 
							src={failedImages.has(movie.image) ? PLACEHOLDER_IMAGE : movie.image} 
							className="h-full w-full scale-100 rounded-t-xl object-cover duration-700 group-hover:scale-[1.025]"
							alt={movie.title} 
							height={300} 
							width={200}
							loading={movie.image === featuredMovies[0]?.image ? "eager" : "lazy"}
							onError={() => {
								if (!failedImages.has(movie.image)) {
									setFailedImages(prev => new Set([...prev, movie.image]));
								}
							}}
						/>
						<span className="absolute left-2 top-2 rounded-full bg-slate-950/75 px-2.5 py-1 text-xxs tracking-wide text-slate-200 backdrop-blur-sm">{movie.year}</span>
						<span className="absolute right-2 top-2 rounded-full bg-slate-950/75 px-2.5 py-1 text-xxs tracking-wide text-slate-200 backdrop-blur-sm">{movie.ageRating || "NR"}</span>
					</div>
					<div className="grid row-span-2 grid-rows-subgrid gap-y-0 w-full transition-all duration-300 movie-info">
						<p className="movie-title flex min-h-17 w-full max-w-full items-start justify-center bg-slate-900/80 px-3 py-3 text-center text-xs leading-5 tracking-wide transition-colors duration-300 line-clamp-2 group-hover:bg-slate-800 xl:text-sm">{movie.title}</p>
						<div className="grid grid-cols-2 border-t border-white/6 text-xxs tracking-wide uppercase text-slate-400">
							<span className="truncate border-r border-white/6 px-2 py-1.5 text-center">{movie.genre}</span>
							<span className="px-2 py-1.5 text-center">{movie.duration} mins</span>
												{(() => {
													const averageScore = getAverageMigacriticScore(movie);
													const score = averageScore !== null ? averageScore : "N/A";
													return (
																<div className={`col-span-2 w-full border-t border-white/6 px-2 py-1.5 text-center text-xxs uppercase tracking-wide text-amber-200/75 ${averageScore === null ? "opacity-50" : ""}`}>
															MIGACRITIC SCORE: {score}
														</div>
													);
												})()}
						</div>
					</div>
				</a>
			))}
			</div>
			</div>
			{filteredMovies.length === 0 && (
				<div className="rounded-lg border border-slate-700/80 bg-slate-900/70 p-4 text-center text-sm text-slate-200">
					No watched movies found for your current filters.
				</div>
			)}
		</section>
	)
}
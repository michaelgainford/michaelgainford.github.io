"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { featuredMovies, getAverageMigacriticScore, watchedMovies } from "@/variables/ProjectMovies";

const ROTATION_INTERVAL = 6000;
const SWIPE_THRESHOLD = 50;

export default function Component_FeaturedMovieSpotlight() {
	const [activeIndex, setActiveIndex] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const [isTouching, setIsTouching] = useState(false);
	const touchStart = useRef(null);

	useEffect(() => {
		if (featuredMovies.length <= 1 || isPaused || isTouching) {
			return undefined;
		}

		const intervalId = window.setInterval(() => {
			setActiveIndex((currentIndex) => (currentIndex + 1) % featuredMovies.length);
		}, ROTATION_INTERVAL);

		return () => window.clearInterval(intervalId);
	}, [isPaused, isTouching]);

	const handleTouchStart = (event) => {
		if (event.touches.length !== 1) {
			touchStart.current = null;
			return;
		}

		const touch = event.touches[0];
		touchStart.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
		setIsTouching(true);
	};

	const handleTouchEnd = (event) => {
		const start = touchStart.current;
		if (event.touches.length === 0) setIsTouching(false);
		touchStart.current = null;
		if (!start || event.touches.length > 0 || featuredMovies.length <= 1) return;

		const touch = Array.from(event.changedTouches).find((item) => item.identifier === start.id);
		if (!touch) return;

		const deltaX = touch.clientX - start.x;
		const deltaY = touch.clientY - start.y;
		if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) <= Math.abs(deltaY)) return;

		const direction = deltaX < 0 ? 1 : -1;
		setActiveIndex((index) => (index + direction + featuredMovies.length) % featuredMovies.length);
	};

	const featuredMovie = featuredMovies[activeIndex] ?? watchedMovies[0];
	const featuredMovieScore = getAverageMigacriticScore(featuredMovie);

	return (
		<div
			className="grid touch-pan-y touch-pinch-zoom grid-cols-1 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/70 shadow-card-xl lg:order-first lg:grid-cols-[200px_minmax(0,1fr)]"
			onMouseEnter={() => setIsPaused(true)}
			onMouseLeave={() => setIsPaused(false)}
			onTouchStart={handleTouchStart}
			onTouchEnd={handleTouchEnd}
			onTouchCancel={() => {
				touchStart.current = null;
				setIsTouching(false);
			}}
		>
			<div className="relative mx-auto w-full max-w-50 aspect-2/3 bg-black lg:mx-0">
				<Image
					src={featuredMovie.image}
					alt={featuredMovie.title}
					fill
					className="object-cover"
					sizes="200px"
					loading="eager"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
				<div className="absolute left-4 top-4 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xxs uppercase tracking-em-18 text-slate-300">
					Featured Movie
				</div>
			</div>
			<div className="flex flex-col justify-between gap-5 p-5 lg:p-7">
				<div>
					<div className="mb-3 flex flex-wrap gap-2 text-xxs uppercase tracking-em-16 text-slate-300">
						<span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1">{featuredMovie.genre}</span>
						<span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1">{featuredMovie.year}</span>
						<span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1">{featuredMovie.duration} mins</span>
						<span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1">Rating: {featuredMovieScore !== null ? featuredMovieScore : "N/A"}</span>
					</div>
					<h2 className="text-xl font-semibold uppercase tracking-wide text-slate-100 lg:text-3xl">{featuredMovie.title}</h2>
					<p className="mt-4 max-w-[70ch] text-sm leading-7 text-slate-300 lg:text-base">{featuredMovie.description}</p>
				</div>
				<div className="flex justify-end max-sm:justify-center">
					{featuredMovies.length > 1 && (
						<p className="mr-3 text-xxs uppercase tracking-em-16 text-slate-400 sm:hidden">Swipe to explore</p>
					)}
					<div className="flex items-center gap-2">
						{featuredMovies.map((movie, index) => (
							<button
								key={`${movie.title}-${index}`}
								type="button"
								onClick={() => setActiveIndex(index)}
								aria-label={`Show ${movie.title}`}
								className={`h-2.5 w-2.5 rounded-full transition-all ${
									index === activeIndex ? "bg-slate-300" : "bg-slate-600 hover:bg-slate-500"
								}`}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
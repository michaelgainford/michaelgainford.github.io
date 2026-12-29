"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { unwatchedMovies } from "@/variables/ProjectMovies";
const PLACEHOLDER_IMAGE = "/placeholder-files/square-template.webp";

export default function Component_MoviesToWatch() {
	const scrollContainerRef = useRef(null);
	const [scrollWidth, setScrollWidth] = useState(240);
	const [failedImages, setFailedImages] = useState(new Set());

	useEffect(() => {
		const calculateScrollWidth = () => {
			if (scrollContainerRef.current) {
				const container = scrollContainerRef.current;
				const firstChild = container.querySelector('.movie-card');
				
				if (firstChild) {
					const cardWidth = firstChild.offsetWidth;
					const gap = parseInt(window.getComputedStyle(container).columnGap);
					setScrollWidth(cardWidth + gap);
				}
			}
		};

		// Calculate on mount
		calculateScrollWidth();

		// Create ResizeObserver to watch for viewport changes
		const resizeObserver = new ResizeObserver(calculateScrollWidth);
		if (scrollContainerRef.current) {
			resizeObserver.observe(scrollContainerRef.current);
		}

		// Also listen for window resize
		window.addEventListener('resize', calculateScrollWidth);

		return () => {
			resizeObserver.disconnect();
			window.removeEventListener('resize', calculateScrollWidth);
		};
	}, []);

	const scrollLeft = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({
				left: -scrollWidth,
				behavior: 'smooth'
			});
		}
	};

	const scrollRight = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({
				left: scrollWidth,
				behavior: 'smooth'
			});
		}
	};

	return (
		<section className="my-10 w-full border-t border-white/8 pt-8 xl:my-16" id="to-watch">
		<div className="mb-5 flex items-center justify-between gap-4">
			<h2 className="text-sm font-semibold uppercase tracking-em-18 text-slate-200 lg:text-base">To Watch</h2>
			<span className="rounded-full bg-white/5 px-3 py-1.5 text-xxs uppercase tracking-wider text-slate-300">{unwatchedMovies.length} movies</span>
		</div>
		<div className="relative min-h-25">
			{/* Left scroll button */}
			<button
				onClick={scrollLeft}
				type="button"
				className="absolute left-3 top-1/2 -translate-y-1/2 z-20 cursor-pointer rounded-full bg-slate-800/90 p-3 text-slate-100 shadow-lg ring-1 ring-inset ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-slate-700"
				aria-label="Scroll left"
			>
				<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
					<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
				</svg>
			</button>

			{/* Right scroll button */}
			<button
				onClick={scrollRight}
				type="button"
				className="absolute right-3 top-1/2 -translate-y-1/2 z-20 cursor-pointer rounded-full bg-slate-800/90 p-3 text-slate-100 shadow-lg ring-1 ring-inset ring-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-slate-700"
				aria-label="Scroll right"
			>
				<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
					<path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
				</svg>
			</button>

		<div ref={scrollContainerRef} className="min-h-25 movies-grid w-full grid grid-flow-col auto-cols-max gap-x-4 gap-y-0 xl:gap-x-12 overflow-x-auto snap-x snap-mandatory no-scrollbar">
			{unwatchedMovies.map((movie, id) => (
			<a key={id} href={movie.imdb_url} target="_blank" rel="noreferrer" className="movie-card group grid w-36 shrink-0 cursor-pointer snap-center snap-always row-span-3 grid-rows-subgrid gap-y-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900/70 text-light_colour shadow-lg shadow-black/15 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-amber-200/20 hover:bg-slate-800/85 hover:shadow-xl hover:shadow-black/25">
			<div className="w-full max-w-full movie-poster flex-shrink-0">
				<Image 
					src={failedImages.has(movie.image) ? PLACEHOLDER_IMAGE : movie.image} 
					className="aspect-2/3 h-auto w-full scale-100 rounded-t-xl object-cover duration-700 group-hover:scale-[1.025]"
					alt={movie.title} 
					width={144} 
					height={216}
					onError={() => {
						if (!failedImages.has(movie.image)) {
							setFailedImages(prev => new Set([...prev, movie.image]));
						}
					}}
				/>
			</div>
				<div className="grid row-span-2 grid-rows-subgrid gap-y-0 w-full movie-info">
					<p className="movie-title flex min-h-16 w-full items-start justify-center bg-slate-900/80 px-3 py-3 text-center text-xs leading-5 tracking-wide transition-colors duration-300 line-clamp-3 group-hover:bg-slate-800">
						{movie.title}
					</p>
					<div className="grid flex-shrink-0 grid-cols-3 border-t border-white/6 text-xxs tracking-wide uppercase text-slate-400">
						<span className="border-r border-white/6 px-2 py-1.5 text-center">{movie.year}</span>
						<span className="border-r border-white/6 px-2 py-1.5 text-center">{movie.ageRating || "NR"}</span>
						<span className="px-2 py-1.5 text-center">{movie.duration} mins</span>
					</div>
				</div>
			</a>
			))}
		</div>
		</div>
	</section>		
	)
}
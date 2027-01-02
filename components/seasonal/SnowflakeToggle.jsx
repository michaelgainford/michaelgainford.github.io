'use client';

import { useEffect, useState } from 'react';

export default function SnowflakeToggle() {
	const [isVisible, setIsVisible] = useState(true);
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
		const stored = localStorage.getItem('snowflakes-enabled');
		if (stored !== null) {
			setIsVisible(stored === 'true');
		}
	}, []);

	const handleToggle = () => {
		const newState = !isVisible;
		setIsVisible(newState);
		localStorage.setItem('snowflakes-enabled', newState);

		const snowflakesEl = document.querySelector('.snowflakes');
		if (snowflakesEl) {
			snowflakesEl.style.display = newState ? 'block' : 'none';
		}
	};

	if (!isMounted) return null;

	return (
		<button
			type="button"
			onClick={handleToggle}
			aria-label={isVisible ? 'Pause snowflakes' : 'Resume snowflakes'}
			title={isVisible ? 'Pause snowflakes' : 'Resume snowflakes'}
			className="snowflake-toggle fixed bottom-4 left-4 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-800 shadow-lg transition duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
		>
			{isVisible ? (
				<svg
					aria-hidden="true"
					className="h-6 w-6 text-amber-500"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="-44 -44 88 88"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
				>
					<g id="branch">
						<line x1="0" y1="-35" x2="0" y2="35" />
						<line x1="-6" y1="-28" x2="-12" y2="-36" />
						<line x1="6" y1="-28" x2="12" y2="-36" />
						<line x1="-6" y1="-14" x2="-15" y2="-18" />
						<line x1="6" y1="-14" x2="15" y2="-18" />
						<line x1="-6" y1="0" x2="-15" y2="0" />
						<line x1="6" y1="0" x2="15" y2="0" />
						<line x1="-6" y1="14" x2="-12" y2="18" />
						<line x1="6" y1="14" x2="12" y2="18" />
						<line x1="-6" y1="28" x2="-12" y2="36" />
						<line x1="6" y1="28" x2="12" y2="36" />
					</g>
					<use href="#branch" transform="rotate(60)" />
					<use href="#branch" transform="rotate(120)" />
				</svg>
			) : (
				<svg
					aria-hidden="true"
					className="h-6 w-6 text-slate-200"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="-44 -44 88 88"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
				>
					<g id="branch">
						<line x1="0" y1="-35" x2="0" y2="35" />
						<line x1="-6" y1="-28" x2="-12" y2="-36" />
						<line x1="6" y1="-28" x2="12" y2="-36" />
						<line x1="-6" y1="-14" x2="-15" y2="-18" />
						<line x1="6" y1="-14" x2="15" y2="-18" />
						<line x1="-6" y1="0" x2="-15" y2="0" />
						<line x1="6" y1="0" x2="15" y2="0" />
						<line x1="-6" y1="14" x2="-12" y2="18" />
						<line x1="6" y1="14" x2="12" y2="18" />
						<line x1="-6" y1="28" x2="-12" y2="36" />
						<line x1="6" y1="28" x2="12" y2="36" />
					</g>
					<use href="#branch" transform="rotate(60)" />
					<use href="#branch" transform="rotate(120)" />
					<line x1="-40" y1="40" x2="40" y2="-40" strokeWidth="2.5" />
				</svg>
			)}
		</button>
	);
}

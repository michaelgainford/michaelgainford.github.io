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
			onClick={handleToggle}
			aria-label={isVisible ? 'Pause snowflakes' : 'Resume snowflakes'}
			title={isVisible ? 'Pause snowflakes' : 'Resume snowflakes'}
			className="snowflake-toggle fixed bottom-4 left-4 z-50 flex items-center justify-center w-12 h-12 bg-slate-800 rounded-full shadow-lg transition-all hover:scale-105 duration-300 ease-in-out cursor-pointer"
		>
			{isVisible ? (
				<svg
					className="text-amber-500"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="-60 -60 120 120"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					width="24"
					height="24"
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
					</g>
					<use href="#branch" transform="rotate(60)" />
					<use href="#branch" transform="rotate(120)" />
				</svg>
			) : (
				<svg
					className="text-slate-200"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="-60 -60 120 120"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					width="24"
					height="24"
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
					</g>
					<use href="#branch" transform="rotate(60)" />
					<use href="#branch" transform="rotate(120)" />
					<line x1="-40" y1="40" x2="40" y2="-40" strokeWidth="2.5" />
				</svg>
			)}
		</button>
	);
}

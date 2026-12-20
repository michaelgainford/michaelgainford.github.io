"use client";

import { useEffect, useState } from "react";

const themeStorageKey = "site-theme";

export default function ThemeToggle() {
	const [theme, setTheme] = useState("dark");

	useEffect(() => {
		const savedTheme = localStorage.getItem(themeStorageKey);
		const initialTheme = savedTheme === "light" ? "light" : "dark";
		document.documentElement.dataset.theme = initialTheme;
		setTheme(initialTheme);
	}, []);

	const toggleTheme = () => {
		const nextTheme = theme === "dark" ? "light" : "dark";
		document.documentElement.dataset.theme = nextTheme;
		localStorage.setItem(themeStorageKey, nextTheme);
		setTheme(nextTheme);
	};

	const nextThemeLabel = theme === "dark" ? "light" : "dark";

	return (
		<button
			type="button"
			className="theme-toggle fixed bottom-4 left-4 z-50 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-amber-400 shadow-lg transition duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
			onClick={toggleTheme}
			aria-label="Light mode"
			aria-pressed={theme === "light"}
			title={`Switch to ${nextThemeLabel} mode`}
		>
			{theme === "dark" ? (
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					className="h-6 w-6"
				>
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
				</svg>
			) : (
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="h-6 w-6"
				>
					<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
				</svg>
			)}
		</button>
	);
}

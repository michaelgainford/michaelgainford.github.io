"use client";

import Link from "next/link";
import { dataForAllProjects } from "@/variables/Data";
import { devResources } from "@/variables/DevResources";

function timeBasedGreeting() {
	const date = new Date();
	const hours = date.getHours();

	if (hours < 12) {
		return "Good morning";
	}

	if (hours < 18) {
		return "Good afternoon";
	}

	return "Good evening";
}

const activeProjects = dataForAllProjects.filter(
	(project) => project.projectStatus.archived === false
);
const statItems = [
	{
		label: "Dev Projects",
		value: activeProjects.length.toString().padStart(2, "0"),
		href: "/projects"
	},
	{
		label: "Dev Resources",
		value: devResources.length.toString().padStart(2, "0"),
		href: "/web-development/dev-resources"
	}
];

const primaryLinkStyles =
	"inline-flex items-center justify-center rounded-sm border border-amber-500/40 bg-amber-500 px-5 py-3 text-xxs-plus tracking-em-18 text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-400 sm:px-6 sm:text-xs sm:tracking-em-24 lg:text-sm font-bold";
const secondaryLinkStyles =
	"inline-flex items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 px-5 py-3 text-xxs-plus tracking-em-18 text-slate-100 transition duration-300 hover:-translate-y-1 hover:border-slate-500 hover:bg-slate-800 sm:px-6 sm:text-xs sm:tracking-em-24 lg:text-sm";

export function HomeSnapshot({ movieCount, clubPageCount }) {
	const snapshotItems = [
		...statItems,
		{ label: "Movies in db", value: movieCount.toString().padStart(2, "0"), href: "/projects/movies-database" },
		{ label: "EPL Club Pages", value: clubPageCount.toString().padStart(2, "0"), href: "/projects/football/competitions/english-premier-league/all-clubs" }
	];

	return (
		<div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:rounded-[1.25rem] sm:p-6 lg:flex lg:flex-col">
			<p className="text-xxs uppercase tracking-em-18 text-slate-500 sm:text-xs sm:tracking-em-35">
				Site Snapshot
			</p>
			<div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex-1 lg:auto-rows-fr lg:grid-cols-2">
				{snapshotItems.map((item) => (
					<Link key={item.label} href={item.href} className="home-mini-card rounded-lg border border-slate-800 bg-slate-900/80 p-3 sm:rounded-xl sm:p-4 transition-colors hover:border-amber-500/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 lg:grid lg:grid-rows-[auto_auto_auto] gap-y-2">
						<p className="text-2xl text-slate-100 sm:text-3xl lg:flex lg:items-end lg:text-4xl leading-none text-center justify-center">{item.value}</p>
						<span aria-hidden="true" className="home-mini-card-divider mx-auto my-3 block h-0.75 w-4 max-w-full rounded-full bg-slate-700 lg:my-1" />
						<p className="mt-1 text-micro uppercase tracking-em-12 text-slate-500 sm:text-xs sm:tracking-em-20 lg:mt-0 lg:flex lg:items-start justify-center text-center">
							{item.label}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
}

export default function Component_HomePageIntro({ movieCount, clubPageCount }) {
	return (
		<section className="relative w-full pb-6 xl:pb-16">
			<div className="absolute inset-x-0 top-4 -z-10 h-48 rounded-4xl bg-linear-to-r from-amber-500/10 via-transparent to-sky-500/10 blur-3xl" />
			<div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.9fr)] lg:gap-6 xl:gap-8">
				<div className="relative mb-4 overflow-hidden rounded-xl border border-slate-800 bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 p-5 sm:mb-0 sm:rounded-3xl sm:p-8 xl:p-10">
					<div className="absolute -top-8 right-0 h-32 w-32 rounded-full bg-amber-500/10 blur-3xl" />
					<div className="absolute bottom-0 left-8 h-24 w-24 rounded-full bg-sky-500/10 blur-3xl" />
					<div className="relative flex h-full flex-col justify-between gap-8">
						<div className="space-y-5">
						<p className="text-xxs uppercase tracking-em-18 text-amber-400 sm:text-xs sm:tracking-em-35">
								{timeBasedGreeting()} and welcome
							</p>
							<div className="space-y-4">
								<h1 className="max-w-3xl text-xl leading-tight text-slate-100 text-balance tracking-wide md:text-2xl xl:text-3xl">
									A personal web development site built to collect projects, useful tools, and the ideas behind them
								</h1>
								<p className="max-w-2xl text-sm leading-6 tracking-normal text-slate-400 sm:text-base sm:leading-7 sm:tracking-wide xl:text-lg">
									michaelgainford.dev brings together original builds, football and movie side projects, and a curated set of development resources in one place. Start with the highlights, or dive straight into the full library.
								</p>
							</div>
						</div>
						<div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
							<Link href="/projects" className={primaryLinkStyles}>
								Browse Projects
							</Link>
							<Link href="/web-development/dev-resources" className={secondaryLinkStyles}>
								Explore Resources
							</Link>
							<Link href="/general/about" className={secondaryLinkStyles}>
								About This Site
							</Link>
						</div>
					</div>
				</div>

				<div className="hidden gap-4 grid-cols-1 lg:grid lg:grid-cols-1">
					<HomeSnapshot movieCount={movieCount} clubPageCount={clubPageCount} />
				</div>
			</div>
		</section>
	);
}
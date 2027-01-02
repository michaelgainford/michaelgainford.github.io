"use client";

import Link from "next/link";
import { useState } from "react";
import { dataForAllProjects } from "@/variables/Data";

const projectFilters = [
	{ value: "active", label: "Active" },
	{ value: "archive", label: "Archive" },
	{ value: "coming-soon", label: "Coming Soon" },
];

const getProjectStatus = (project) => {
	if (project.projectStatus.archived) return "archive";
	if (project.projectStatus.underConstruction) return "coming-soon";
	return "active";
};

const sortedProjects = [...dataForAllProjects].sort((leftProject, rightProject) => {
	if (leftProject.projectStatus.archived !== rightProject.projectStatus.archived) {
		return Number(leftProject.projectStatus.archived) - Number(rightProject.projectStatus.archived);
	}

	return leftProject.name.localeCompare(rightProject.name);
});

function ProjectAction({ mobile = false, project }) {
	const label = mobile ? "Visit Project" : "Open Project";
	const classes = `min-h-11 items-center gap-3 rounded-full border px-4 text-xxs-plus uppercase tracking-em-28 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${project.projectsCard?.iconColour ?? project.color}`;

	if (project.projectStatus.underConstruction) {
		return (
			<span className={`group/tooltip relative ${mobile ? "mx-auto mt-4 flex w-fit" : "mx-auto hidden w-fit self-end sm:row-start-3 sm:mb-6 sm:block xl:mb-7"}`}>
				<button
					type="button"
					disabled
					title="Coming Soon"
					aria-label={`Coming Soon: ${project.name}`}
					className={`${classes} flex cursor-not-allowed border-slate-800 bg-slate-950/60 opacity-50`}
				>
					<span className="text-slate-400">Coming Soon</span>
				</button>
				<span
					role="tooltip"
					className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded bg-slate-100 px-2 py-1 text-xxs font-medium text-slate-950 opacity-0 shadow-lg transition-opacity group-hover/tooltip:opacity-100"
				>
					Coming Soon
				</span>
			</span>
		);
	}

	return (
		<Link
			href={project.href}
			className={`${classes} ${mobile ? "mx-auto mt-4 flex w-fit" : "mx-auto hidden self-end sm:row-start-3 sm:mb-6 sm:inline-flex xl:mb-7"} border-slate-800 bg-slate-900/80 hover:border-current hover:bg-slate-800`}
		>
			<span className="text-slate-200">{label}</span>
			<span className="sr-only">: {project.name}</span>
			<span aria-hidden="true" className="text-slate-200">→</span>
		</Link>
	);
}

export default function Component_ProjectsGrid() {
	const [selectedStatus, setSelectedStatus] = useState("active");
	const visibleProjects = sortedProjects.filter(
		(project) => getProjectStatus(project) === selectedStatus,
	);

	return (
		<div className="w-full">
			<div className="relative mx-auto mb-8 w-full max-w-sm sm:hidden">
				<label htmlFor="mobile-project-filter" className="sr-only">
					Filter projects by status
				</label>
				<select
					id="mobile-project-filter"
					aria-controls="projects-grid"
					value={selectedStatus}
					onChange={(event) => setSelectedStatus(event.target.value)}
					className="min-h-12 w-full appearance-none rounded-full border border-slate-700 bg-slate-900/70 py-3 pl-5 pr-12 text-xxs-plus font-semibold uppercase tracking-em-18 text-slate-200 outline-none transition-colors focus:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200"
				>
					{projectFilters.map((filter) => {
						const projectCount = sortedProjects.filter(
							(project) => getProjectStatus(project) === filter.value,
						).length;

						return (
							<option key={filter.value} value={filter.value}>
								{filter.label} ({projectCount})
							</option>
						);
					})}
				</select>
				<svg
					aria-hidden="true"
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
					className="pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 text-slate-300"
				>
					<path d="m4 6 4 4 4-4" />
				</svg>
			</div>

			<div
				aria-label="Filter projects by status"
				className="mb-8 hidden flex-wrap justify-center gap-2 sm:flex"
				role="group"
			>
				{projectFilters.map((filter) => {
					const isSelected = selectedStatus === filter.value;
					const projectCount = sortedProjects.filter(
						(project) => getProjectStatus(project) === filter.value,
					).length;

					return (
						<button
							key={filter.value}
							type="button"
							aria-controls="projects-grid"
							aria-pressed={isSelected}
							onClick={() => setSelectedStatus(filter.value)}
							className={`min-h-11 cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-em-18 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${
								isSelected
									? "border-slate-300 bg-slate-100 text-slate-950"
									: "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:bg-slate-800 hover:text-slate-100"
							}`}
						>
							{filter.label} <span aria-hidden="true">({projectCount})</span>
						</button>
					);
				})}
			</div>

			<div
				id="projects-grid"
				className="relative grid w-full gap-5 pb-4 md:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7 xl:grid-cols-4 3xl:grid-cols-5"
			>
				{visibleProjects.map((project) => (
					<article
						key={project.href}
						className={`group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-slate-800 bg-linear-to-br from-slate-950/95 via-slate-950/88 to-slate-900/90 transition duration-300 hover:-translate-y-1 hover:border-slate-600/80 hover:bg-slate-900/95 sm:row-span-3 sm:grid sm:min-h-88 sm:grid-cols-1 sm:grid-rows-subgrid sm:gap-y-0 ${project.projectStatus.archived ? "opacity-50" : ""}`}
					>
						<div className="h-1 w-full bg-linear-to-r from-white/0 via-white/10 to-white/0" />
						<div className="flex flex-col items-center justify-center gap-6 pt-5 pb-5 sm:row-start-2 sm:p-6 sm:pb-4 xl:p-7 xl:pb-5">
							<div className="flex w-full flex-col items-center gap-5 px-5 text-center sm:px-0 sm:py-10">
								<div className={`project-icon flex h-16 w-16 xl:size-32 shrink-0 items-center justify-center rounded-[1.4rem] border border-slate-800 bg-slate-900/80 transition duration-300 group-hover:border-slate-700 sm:h-20 sm:w-20 ${project.projectsCard?.iconColour ?? project.color}`}>
									<project.icon
										fill="currentColor"
										classes={`h-9 w-auto fill-current transition duration-300 group-hover:scale-105 sm:h-12 ${project.projectsCard?.desktopIconHeight ?? "lg:h-11"}`}
									/>
								</div>
								<div className="min-w-0 space-y-3">
									<h2 className="text-xl font-medium tracking-em-8 text-slate-100 sm:text-xl">
										{project.name}
									</h2>
								</div>
							</div>
						</div>

						<details className="project-card-details group/details mt-auto w-full border-t border-slate-800 sm:hidden">
							<summary className="flex cursor-pointer list-none items-center justify-center gap-2 px-5 py-4 text-xxs-plus uppercase tracking-em-28 text-slate-400 [&::-webkit-details-marker]:hidden">
								<span className="group-open/details:hidden">Read More</span>
								<span className="hidden group-open/details:inline">Read Less</span>
								<span className="sr-only"> about {project.name}</span>
								<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 motion-safe:transition-transform group-open/details:rotate-180">
									<path d="m4 6 4 4 4-4" />
								</svg>
							</summary>
							<div className="px-5 pb-5 text-center">
								<p className="text-sm leading-7 tracking-wide text-slate-400">{project.description}</p>
								<ProjectAction mobile project={project} />
							</div>
						</details>

						<ProjectAction project={project} />
					</article>
				))}
			</div>
		</div>
	);
}

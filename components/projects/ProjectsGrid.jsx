import Link from "next/link";
import { dataForAllProjects } from "@/variables/Data";

const sortedProjects = [...dataForAllProjects].sort((leftProject, rightProject) => {
	if (leftProject.projectStatus.archived !== rightProject.projectStatus.archived) {
		return Number(leftProject.projectStatus.archived) - Number(rightProject.projectStatus.archived);
	}

	return leftProject.name.localeCompare(rightProject.name);
});

export default function Component_ProjectsGrid() {
	return (
		<div className="relative grid w-full gap-5 pb-4 md:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7 xl:grid-cols-4 3xl:grid-cols-5">
			{sortedProjects.map((project, index) => (
				<article
					key={index}
					className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.4rem] border border-slate-800 bg-linear-to-br from-slate-950/95 via-slate-950/88 to-slate-900/90 transition duration-300 hover:-translate-y-1 hover:border-slate-600/80 hover:bg-slate-900/95 sm:min-h-88 ${project.projectStatus.archived ? "opacity-50" : ""}`}
				>
					<div className="h-1 w-full bg-linear-to-r from-white/0 via-white/10 to-white/0" />
					<div className="flex flex-1 flex-col items-center justify-center gap-6 p-5 sm:p-6 xl:p-7">
						<div className="flex flex-col items-center gap-5 sm:py-10 sm:text-center">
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

						<details className="group/details border-t border-slate-800/80 pt-4 sm:hidden">
							<summary className="cursor-pointer text-xxs-plus uppercase tracking-em-28 text-slate-400">
								<span className="group-open/details:hidden pl-1">Read more</span>
								<span className="hidden group-open/details:inline pl-1">Read less</span>
								<span className="sr-only"> about {project.name}</span>
							</summary>
							<p className="mt-3 text-sm leading-7 tracking-wide text-slate-400">{project.description}</p>
							<Link href={project.href} className={`mt-4 inline-flex min-h-11 items-center gap-3 rounded-full border border-slate-800 bg-slate-900/80 px-4 text-xxs-plus uppercase tracking-em-28 transition-colors duration-300 hover:border-current hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${project.projectsCard?.iconColour ?? project.color}`}>
								<span className="text-slate-200">Open Project</span>
								<span className="sr-only">: {project.name}</span>
								<span aria-hidden="true" className="text-slate-200">→</span>
							</Link>
						</details>

						<Link href={project.href} className={`hidden sm:inline-flex mx-auto min-h-11 items-center gap-3 rounded-full border border-slate-800 bg-slate-900/80 px-4 text-xxs-plus uppercase tracking-em-28 transition-colors duration-300 hover:border-current hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200 ${project.projectsCard?.iconColour ?? project.color}`}>
							<span className="text-slate-200">Open Project</span>
							<span className="sr-only">: {project.name}</span>
							<span aria-hidden="true" className="text-slate-200">→</span>
						</Link>
					</div>
				</article>
			))}
		</div>
	);
}
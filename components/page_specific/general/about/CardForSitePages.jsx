"use client";

import Link from "next/link";
import { sharedHeadingStyles } from "@/variables/Styles";
import SitePagesData from "@/data/data_for__site_pages.json";
import { useVesperGate } from "./VesperGate";

function buildPageTree(pages) {
	const nodes = pages.map((page) => ({ ...page, children: [] }));
	const rootNodes = [];

	for (const node of nodes) {
		const nodePath = node.href.replace(/\/+$/, "") || "/";
		const parent = nodes
			.filter((candidate) => {
				if (candidate === node || candidate.href === "/") {
					return false;
				}

				const candidatePath = candidate.href.replace(/\/+$/, "");
				return nodePath.startsWith(`${candidatePath}/`);
			})
			.sort((left, right) => right.href.length - left.href.length)[0];

		if (parent) {
			parent.children.push(node);
		} else {
			rootNodes.push(node);
		}
	}

	return rootNodes;
}

function PageTreeList({ nodes }) {
	return (
		<ul className="ml-2 space-y-2 border-l border-slate-700/80 pl-5">
			{nodes.map((node) => (
				<li key={node.href} className="relative">
					<span
						aria-hidden="true"
						className="absolute -left-5 top-5 h-px w-4 bg-slate-700/80"
					/>
					<Link
						href={node.href}
						className="group inline-flex max-w-full items-start gap-3 rounded-md py-2 pr-3 transition-colors hover:bg-slate-800/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200"
					>
						<span
							aria-hidden="true"
							className="mt-1.5 size-2 shrink-0 rounded-full border border-slate-500 bg-slate-900 transition-colors group-hover:border-slate-300 group-hover:bg-slate-300"
						/>
						<span>
							<span className="block font-medium text-slate-300 transition-colors group-hover:text-slate-100">
								{node.name}
							</span>
							<span className="mt-1 block text-xs text-slate-400/80 lg:text-sm">
								{node.description}
							</span>
						</span>
					</Link>
					{node.children.length > 0 && (
						<PageTreeList nodes={node.children} />
					)}
				</li>
			))}
		</ul>
	);
}

export default function Component_SitePages() {
	const { isOpen } = useVesperGate();
	const categories = SitePagesData.categories.filter(
		(category) => category.name !== "Pigeon (Admin)" || isOpen
	);

	return (
		<div
			data-card="site-pages"
			className="col-span-12 px-6 py-12 transition-all duration-500 border rounded-lg border-slate-500/10 group/pages hover:border-slate-300 lg:p-8 2xl:py-16 @container"
		>
			<h2 className={`${sharedHeadingStyles} group-hover/pages:border-slate-300 mb-8`}>
				Site Pages
			</h2>

			<div className="grid grid-cols-1 gap-10 text-left @3xl:grid-cols-2 @3xl:gap-x-12 @3xl:gap-y-10">
				{categories.map((category) => (
					<section
						key={category.name}
						className="min-w-0 border-t border-slate-800/80 pt-6 first:border-t-0 first:pt-0 @3xl:border-t-0 @3xl:pt-0"
					>
						<div className="mb-4">
							<h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-300 lg:text-base">
								<span className="text-lg">{category.icon}</span>
								{category.name}
							</h3>
							<p className="mt-1 text-xs text-slate-400/80 lg:text-sm">
								{category.description}
							</p>
						</div>

						<PageTreeList nodes={buildPageTree(category.pages)} />
					</section>
				))}
			</div>
		</div>
	);
}

import Link from "next/link";
import { sharedHeadingStyles } from "@/variables/Styles";
import SitePagesData from "@/data/data_for__site_pages.json";

export default function Component_SitePages() {
	const categories = SitePagesData.categories;

	return (
		<div
			data-card="site-pages"
			className="col-span-12 px-6 py-12 text-xs transition-all duration-500 border rounded-lg border-slate-500/10 group/pages hover:border-amber-500 lg:p-8 2xl:py-16 @container"
		>
			<h2 className={`${sharedHeadingStyles} group-hover/pages:border-amber-500/80 mb-8`}>
				Site Pages
			</h2>

			<div className="flex flex-col gap-12 text-left">
				{categories.map((category, categoryIndex) => (
					<div key={categoryIndex} className="flex flex-col gap-4">
						<div>
							<h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-amber-500/80 lg:text-base">
								<span className="text-lg">{category.icon}</span>
								{category.name}
							</h3>
							<p className="mt-1 text-xs text-slate-400/80 lg:text-sm">
								{category.description}
							</p>
						</div>

						<ul className="grid grid-cols-1 @lg:grid-cols-2 gap-3 lg:gap-4">
							{category.pages.map((page, pageIndex) => (
								<li key={pageIndex}>
									<Link
										href={page.href}
										className="flex flex-col gap-1 p-3 rounded-lg border border-slate-500/30 transition-all duration-300 hover:border-amber-500/60 hover:bg-slate-900/50 lg:py-4"
									>
										<p className="font-medium text-amber-500/80 hover:text-amber-400">
											{page.name}
										</p>
										<p className="text-xs text-slate-400/70 lg:text-sm">
											{page.description}
										</p>
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
}

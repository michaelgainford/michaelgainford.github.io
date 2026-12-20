import Link from "next/link";
import { premierLeagueHubUrl } from "@/variables/ProjectPremierLeague";
import { globalWrapperFixedWidth } from "@/variables/Styles";


// trail: intermediate crumbs after the hub, e.g. [{ label, href }]; current: label of the current page
export default function PremierLeagueBreadcrumbs({ trail = [], current }) {
	const crumbs = [{ label: "Premier League", href: premierLeagueHubUrl }, ...trail];

	return (
		<div className="w-full border-b border-epl-500/20 py-4">
		<nav aria-label="Breadcrumb" className={globalWrapperFixedWidth}>
			<ol className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 text-xxs md:text-xs uppercase tracking-wider">
				{crumbs.map((crumb) => (
					<li key={crumb.href} className="flex items-center gap-2">
						<Link href={crumb.href} className="underline-offset-2 hover:underline focus-visible:underline">
							{crumb.label}
						</Link>
						<span aria-hidden="true">/</span>
					</li>
				))}
				<li aria-current="page" className="font-bold">{current}</li>
			</ol>
		</nav>
		</div>
	);
}


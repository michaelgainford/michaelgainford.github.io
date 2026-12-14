import { sharedHeadingStyles } from "@/variables/Styles";
import StyleGuideData from "@/data/data_for__styleguide.json";
import Link from "next/link";

const BrandColours = StyleGuideData.BrandColours;
const ProjectColours = StyleGuideData.ProjectColours;

export default function Component_StyleGuidePreview() {
	return (
		<div
			data-card="style-guide-preview"
			className="col-span-12 px-6 py-12 transition-all duration-500 border rounded-lg border-slate-500/10 group/style-guide hover:border-amber-500 lg:p-8 2xl:py-16 @container"
		>
			<div className="flex flex-col gap-8">
				<div className="flex flex-col gap-2">
					<h2
						className={`${sharedHeadingStyles} group-hover/style-guide:border-amber-500/80`}
					>
						Design System
					</h2>
					<p className="text-xs text-slate-400/80 text-center lg:text-sm">
						This site uses a carefully crafted design system. Visit the{" "}
						<Link
							href="/general/site-style-guide"
							className="text-amber-500/80 hover:text-amber-400 underline"
						>
							full style guide
						</Link>{" "}
						for complete documentation.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-8 @2xl:grid-cols-2">
					{/* Brand Colours */}
					<div className="p-6 text-left border rounded-lg border-slate-200/5 bg-slate-200/5">
						<h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500/80 mb-4">
							Brand Colours
						</h3>
						<div className="grid grid-cols-3 @lg:grid-cols-4 gap-3">
							{BrandColours.slice(0, 8).map((colour, index) => (
								<div
									key={index}
									className="flex flex-col gap-2 opacity-80 hover:opacity-100 transition-opacity"
									title={colour.class}
								>
									<div
										className={`${colour.class_background} aspect-square rounded-md border border-slate-500/20`}
									/>
									<p className="text-xs text-slate-400/80 truncate">
										{colour.class.split("-").pop()}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* Project Colours */}
					<div className="p-6 text-left border rounded-lg border-slate-200/5 bg-slate-200/5">
						<h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500/80 mb-4">
							Project Colours
						</h3>
						<div className="grid grid-cols-3 @lg:grid-cols-4 gap-3">
							{ProjectColours.slice(0, 8).map((colour, index) => (
								<div
									key={index}
									className="flex flex-col gap-2 opacity-80 hover:opacity-100 transition-opacity"
									title={colour.class}
								>
									<div
										className={`${colour.class_background} aspect-square rounded-md border border-slate-500/20`}
									/>
									<p className="text-xs text-slate-400/80 truncate">
										{colour.class.split("-").pop()}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

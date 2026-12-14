import { sharedHeadingStyles } from "@/variables/Styles";
import StyleGuideInfo from "@/components/site_elements/StyleGuideInfo";

export default function Component_DesignSystem() {
	return (
		<div
			data-card="design-system"
			className="col-span-12 px-6 py-12 transition-all duration-500 border rounded-lg border-slate-500/10 group/design-system hover:border-amber-500 lg:p-8 2xl:py-16 @container"
		>
			<h2
				className={`${sharedHeadingStyles} group-hover/design-system:border-amber-500/80 mb-8`}
			>
				Design System
			</h2>

			<StyleGuideInfo />
		</div>
	);
}

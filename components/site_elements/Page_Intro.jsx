'use client';

import { useEffect, useId, useRef, useState } from 'react';

export default function Component_PageIntro({
	text,
	text_colour,
	classes_text_colour,
	classes_text_alignment,
	font_sizes,
	classes_font_sizes,
	classes_width,
	classes_margin,
	other_classes,
	classes_other,
}){
	const [isExpanded, setIsExpanded] = useState(false);
	const [hasOverflow, setHasOverflow] = useState(false);
	const paragraphRef = useRef(null);
	const paragraphId = useId();

	useEffect(() => {
		const paragraph = paragraphRef.current;
		let active = true;

		const checkOverflow = () => {
			if (!active) return;

			// Measure the collapsed height even while the paragraph is expanded.
			if (isExpanded) paragraph.classList.add('line-clamp-4');
			const overflows = paragraph.scrollHeight > paragraph.clientHeight;
			if (isExpanded) paragraph.classList.remove('line-clamp-4');
			setHasOverflow(overflows);
		};

		const observer = new ResizeObserver(checkOverflow);
		observer.observe(paragraph);
		window.addEventListener('resize', checkOverflow);
		document.fonts.addEventListener('loadingdone', checkOverflow);
		document.fonts.ready.then(checkOverflow);

		return () => {
			active = false;
			observer.disconnect();
			window.removeEventListener('resize', checkOverflow);
			document.fonts.removeEventListener('loadingdone', checkOverflow);
		};
	}, [text, isExpanded]);

	return (
		<div className={`mx-auto mb-8 ${hasOverflow ? '[&>p]:mb-2!' : ''}`}>
			<p
				id={paragraphId}
				ref={paragraphRef}
				className={`mx-auto mb-8 ${classes_margin} xl:mb-16 ${classes_width} lg:max-w-[80ch] lg:mt-10 ${text_colour} ${classes_text_colour} font-medium tracking-wider ${font_sizes} ${classes_font_sizes} ${classes_text_alignment} ${other_classes} ${classes_other} ${!isExpanded ? 'line-clamp-4' : ''}`}
			>
				{text}
			</p>
			{hasOverflow && (
				<button
					type="button"
					aria-controls={paragraphId}
					aria-expanded={isExpanded}
					onClick={() => setIsExpanded((expanded) => !expanded)}
					className={`mx-auto flex cursor-pointer items-center gap-2 rounded-full border border-current/30 px-4 py-2 text-xs font-medium tracking-wider transition-colors hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 ${text_colour || ''} ${classes_text_colour || ''}`}
				>
					{isExpanded ? 'Read less' : 'Read more'}
					<svg
						aria-hidden="true"
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						className={`size-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
					>
						<path d="m4 6 4 4 4-4" />
					</svg>
				</button>
			)}
		</div>
	);
}
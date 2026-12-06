"use client";

import React from "react";

import Image from "next/image";
import ForniteData from "@/data/data_for__fortnite.json";
const Chapters = ForniteData.Chapters;
const imagesFolder = "/gaming/fortnite/";

{/* Styles - Headings */}
const subSectionHeadingStyles = "border-2 px-4 py-3 mb-8 text-slate-900 uppercase tracking-widest lg:mb-8 lg:mt-6 lg:font-bold mt-8 text-xs lg:text-base";

{/* Styles - Snap */}
const snapContainerStyles = "snap-x snap-mandatory overflow-x-auto overflow-y-auto no-scrollbar w-full flex gap-4 md:gap-8";
const snapSlideStyles = "flex flex-col border-2 justify-start object-cover aspect-3/2 relative transition group/season duration-300 min-w-[80dvw] sm:min-w-[70dvw] md:aspect-1000/563! lg:hover:opacity-100 xl:min-w-120 max-w-135 snap-always snap-start cursor-pointer overflow-hidden";
const snapSlideImageStyles = "relative inset-0 z-0 w-full h-full object-fit z-1 max-w-[80dvw] xl:max-w-125";
const snapSlideImageOverlayStyles = "absolute translate-y-32 bottom-0 w-full bg-black/80 z-10 w-full xl:h-30 mt-auto duration-300 bg-black bg-opacity-0 lg:bg-opacity-60 hidden group-hover/season:block transition w-full flex! items-center justify-center group-hover/season:bottom-0 transform group-hover/season:translate-y-0 z-0 text-slate-300 text-xxs lg:text-sm py-2 text-center group-hover/season:opacity-100 flex-col";

export default function Component_ForniteChapters() {
	const [visibleButtons, setVisibleButtons] = React.useState({});
	const [scrollPositions, setScrollPositions] = React.useState({});

	React.useEffect(() => {
		const checkScrollable = () => {
			const newVisibleButtons = {};
			Chapters.forEach((_, index) => {
				const container = document.getElementById(`chapter-seasons-container-${index}`);
				if (container) {
					newVisibleButtons[index] = container.scrollWidth > container.clientWidth;
				}
			});
			setVisibleButtons(newVisibleButtons);
		};

		checkScrollable();
		window.addEventListener('resize', checkScrollable);
		return () => window.removeEventListener('resize', checkScrollable);
	}, []);

	const handleScroll = (index) => {
		const container = document.getElementById(`chapter-seasons-container-${index}`);
		if (container) {
			setScrollPositions(prev => ({
				...prev,
				[index]: {
					isAtStart: container.scrollLeft === 0,
					isAtEnd: container.scrollLeft + container.clientWidth >= container.scrollWidth - 1
				}
			}));
		}
	};

	React.useEffect(() => {
		Chapters.forEach((_, index) => {
			const container = document.getElementById(`chapter-seasons-container-${index}`);
			if (container) {
				handleScroll(index);
				container.addEventListener('scroll', () => handleScroll(index));
			}
		});
		return () => {
			Chapters.forEach((_, index) => {
				const container = document.getElementById(`chapter-seasons-container-${index}`);
				if (container) {
					container.removeEventListener('scroll', () => handleScroll(index));
				}
			});
		};
	}, []);

	return (
		<div className="w-full flex flex-col items-center">
			<h2 className={subSectionHeadingStyles}>Chapters</h2>
			{Chapters.map((chapter, index) => (
			<div key={index} className="w-full mt-8 mb-8 gap-4 flex flex-col lg:mb-16 xl:mb-20 pl-[4%]">
				{visibleButtons[index] && (
					<div className="scroll-buttons flex gap-2 justify-end -translate-x-2 translate-y-10 md:translate-y-0 lg:translate-y-1">
						<div className="button-previous">
							<button 
								onClick={() => {
									const container = document.getElementById(`chapter-seasons-container-${index}`);
									if (container) {
										container.scrollBy({ left: -300, behavior: 'smooth' });
									}
								}} 
								disabled={scrollPositions[index]?.isAtStart}
								className="bg-transparent border-2 border-slate-800 text-slate-800 px-3 py-2 mr-2 hover:bg-slate-800 hover:text-slate-200 hover:cursor-pointer transition text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-800">
								Previous
							</button>
						</div>
						<div className="button-next">
							<button 
								onClick={() => {
									const container = document.getElementById(`chapter-seasons-container-${index}`);
									if (container) {
										container.scrollBy({ left: 300, behavior: 'smooth' });
									}
								}} 
								disabled={scrollPositions[index]?.isAtEnd}
								className="bg-transparent border-2 border-slate-800 text-slate-800 px-3 py-2 mr-2 hover:bg-slate-800 hover:text-slate-200 hover:cursor-pointer transition text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-800">
								Next
							</button>		
						</div>
					</div>
				)}
				<div className="w-full flex flex-col md:flex-row">
					<div className="min-w-37.5 max-w-37.5 flex flex-col justify-center text-center md:mr-4">
						<div className=" flex flex-col items-start md:items-center md:gap-4">
							<h3 className="uppercase text-sm/4 flex flex-row md:flex-col md:tracking-widest font-bold max-md:gap-1">
								<span>Chapter</span>
								<span className="text-sm/4 md:text-4xl">{ chapter.chapter }</span>
							</h3>
							<div className="text-xxs">
								({new Date(chapter.seasons[0].start_date).toLocaleDateString('en-GB')} to {new Date(chapter.seasons[chapter.seasons.length - 1].end_date).toLocaleDateString('en-GB')})
							</div>
						</div>
					</div>
					<div className={`${snapContainerStyles}`} id={`chapter-seasons-container-${index}`}>
						{chapter.seasons.map((season, seasonIndex) => (
							<div key={seasonIndex} className={snapSlideStyles}>
								<Image
									src={`${imagesFolder}chapter-${season.chapter}/${season.mobile_image}-season-artwork.webp`}
									alt={`Chapter ${season.chapter} Season ${season.season}: ${season.theme}`}
									width={540}
									height={315}
									loading={index === 0 && seasonIndex === 0 ? "eager" : "lazy"}
									className={snapSlideImageStyles}
								/>
								<div className={snapSlideImageOverlayStyles}>
									<div className="uppercase chapter-and-season lg:text-base">
										Chapter {season.chapter}, Season {season.season}
									</div>
									<div className="run-dates">
										{new Date(season.start_date).toLocaleDateString('en-GB')} to {new Date(season.end_date).toLocaleDateString('en-GB')}
									</div>
									<div className="theme">Theme: {season.theme}</div>
								</div>
							</div>
						))}
					</div>
				</div>

			</div>
			))}
		</div>
	)
}
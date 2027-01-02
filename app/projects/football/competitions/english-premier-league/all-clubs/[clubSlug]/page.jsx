import Image from "next/image";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

import PremierLeagueBreadcrumbs from "@/components/projects/english-premier-league/PremierLeagueBreadcrumbs";
import { premierLeagueHubUrl, premierLeagueYears } from "@/variables/ProjectPremierLeague";
import ClubFinishesChart from "@/components/projects/english-premier-league/ClubFinishesChart";
import PremierLeagueDataJSON from "@/data/data_for__englishpremierleague.json";
import SitemapDataJSON from "@/data/data_for__sitemap.json";
import { globalPageStyles } from "@/variables/Styles";

function DisclosureCaret() {
	return (
		<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 text-epl-700 transition-transform duration-200 group-open:rotate-180">
			<path d="M6 9l6 6 6-6" />
		</svg>
	);
}

function ManagerSince({ manager, since }) {
	return (
		<span className="inline-flex items-center gap-1.5">
			<span>{manager}</span>
			<span className="relative inline-flex">
				<button
					type="button"
					aria-label={`${manager}, since ${since}`}
					className="peer inline-flex cursor-help rounded-full text-slate-400 transition-colors hover:text-epl-700 focus-visible:text-epl-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-epl-700"
				>
					<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
						<circle cx="12" cy="12" r="9" />
						<path d="M12 11v5" />
						<path d="M12 8h.01" />
					</svg>
				</button>
				<span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-48 -translate-x-1/2 rounded-md bg-epl-900 px-2.5 py-1.5 text-center text-xs font-medium text-white opacity-0 shadow-lg transition-opacity peer-focus-visible:opacity-100 peer-hover:opacity-100">
					Manager since {since}
					<span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-epl-900" />
				</span>
			</span>
		</span>
	);
}

// Required for static export: generate all possible clubSlug params
export async function generateStaticParams() {
	const ClubsData = PremierLeagueDataJSON.Clubs;
	return ClubsData.map((club) => ({ clubSlug: club.clubLogoSlug }));
}

export default async function ClubPage({ params }) {
	const resolvedParams = await params;
	const { clubSlug } = resolvedParams;
	const ClubsData = PremierLeagueDataJSON.Clubs;
	const club = ClubsData.find((c) => c.clubLogoSlug === clubSlug);

	if (!club) {
		return (
			<div className="min-h-screen flex flex-col items-center justify-center">
				<Header />
				<h1 className="text-2xl font-bold mt-8">Club not found</h1>
				<Footer customTextColour="text-epl" />
			</div>
		);
	}

	const clubsDir = "/football/premier-league/club-logos";
	const logoSrc = `${clubsDir}/${club.clubLogoSlug}.svg`;
	const sitemapPage = SitemapDataJSON.Pages.find(
		(page) =>
			page.href ===
			`${premierLeagueHubUrl}/all-clubs/${club.clubLogoSlug}`
	);
	const lastUpdated = sitemapPage?.lastUpdated
		? sitemapPage.lastUpdated.split("-").reverse().join("/")
		: null;

	const splitSeasonObject = Array.isArray(club.premierLeagueSeasonsSplit) && club.premierLeagueSeasonsSplit.length > 0
		? club.premierLeagueSeasonsSplit[0]
		: null;
	const seasonEntries = splitSeasonObject
		? Object.entries(splitSeasonObject)
				.map(([key, season]) => {
					const seasonNumberMatch = key.match(/\d+/);
					const seasonNumber = seasonNumberMatch ? Number(seasonNumberMatch[0]) : null;
					const position = season?.Pos;
					return { seasonNumber, position };
				})
				.filter((entry) => typeof entry.seasonNumber === "number" && typeof entry.position === "number" && entry.position > 0)
		: [];
	const seasonPositions = seasonEntries.map((entry) => entry.position);
	const relegations = seasonEntries.reduce((count, entry, index) => {
		if (index === seasonEntries.length - 1) return count;
		const nextEntry = seasonEntries[index + 1];
		if (typeof nextEntry?.seasonNumber !== "number") return count;
		return nextEntry.seasonNumber - entry.seasonNumber > 1 ? count + 1 : count;
	}, 0);
	const seasonsInPremierLeague =
		seasonPositions.length > 0
			? seasonPositions.length
			: club.numberOfSeasonsInPremierLeague ?? "N/A";
	const premierLeagueTitles = seasonPositions.filter((pos) => pos === 1).length;
	const bestPremierLeagueFinish = seasonPositions.length > 0 ? Math.min(...seasonPositions) : null;
	const bestPositionEntries = seasonEntries.filter((entry) => entry.position === bestPremierLeagueFinish);
	const lowestPremierLeaguePosition = seasonPositions.length > 0 ? Math.max(...seasonPositions) : null;
	const lowestPositionEntries = seasonEntries.filter((entry) => entry.position === lowestPremierLeaguePosition);
	const formatOrdinal = (n) => {
		if (typeof n !== "number") return "N/A";
		const suffixes = ["th", "st", "nd", "rd"];
		const modHundred = n % 100;
		return `${n}${suffixes[(modHundred - 20) % 10] || suffixes[modHundred] || suffixes[0]}`;
	};
	const formatSeasonRange = (seasonNumber) => {
		if (typeof seasonNumber !== "number") return "N/A";
		const startYear = 1991 + seasonNumber;
		const endYear = startYear + 1;
		return `${String(startYear).slice(-2)}-${String(endYear).slice(-2)}`;
	};
	const lowestPositionSeasons = lowestPositionEntries
		.map((entry) => formatSeasonRange(entry.seasonNumber))
		.filter((season) => season !== "N/A");
	const bestPositionSeasons = bestPositionEntries
		.map((entry) => formatSeasonRange(entry.seasonNumber))
		.filter((season) => season !== "N/A");
	const bestPositionDisplay =
		typeof bestPremierLeagueFinish === "number" ? (
			<>
				{formatOrdinal(bestPremierLeagueFinish)}
				{bestPositionSeasons.length > 0 ? (
					<span className="text-xs opacity-50"> ({bestPositionSeasons.join(", ")})</span>
				) : null}
			</>
		) : (
			"N/A"
		);
	const lowestPositionDisplay =
		typeof lowestPremierLeaguePosition === "number" ? (
			<>
				{formatOrdinal(lowestPremierLeaguePosition)}
				{lowestPositionSeasons.length > 0 ? (
					<span className="text-xs opacity-50"> ({lowestPositionSeasons.join(", ")})</span>
				) : null}
			</>
		) : (
			"N/A"
		);
	const cardClass =
		"rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-4 shadow-sm";
	const stadiumDetails =
		Array.isArray(club.stadiumDetails) && club.stadiumDetails.length > 0
			? club.stadiumDetails[0]
			: null;
	const stadiumGoogleMapsUrl =
		Number.isFinite(stadiumDetails?.stadiumLatitude) &&
		Number.isFinite(stadiumDetails?.stadiumLongitude)
			? `https://www.google.com/maps/search/?api=1&query=${stadiumDetails.stadiumLatitude},${stadiumDetails.stadiumLongitude}`
			: null;
	const capacityValue = (() => {
		const rawCap =
			stadiumDetails?.stadiumCapacity
				? stadiumDetails.stadiumCapacity
				: club.stadiumCapacity;
		if (typeof rawCap === "number") return rawCap.toLocaleString();
		if (typeof rawCap === "string" && !isNaN(Number(rawCap))) return Number(rawCap).toLocaleString();
		return rawCap || "N/A";
	})();
	const clubBlurb =
		Array.isArray(club.clubDetails) &&
		club.clubDetails.length > 0 &&
		club.clubDetails[0].clubBlurb
			? club.clubDetails[0].clubBlurb
			: club.clubBlurb;
	const clubDetails =
		Array.isArray(club.clubDetails) && club.clubDetails.length > 0
			? club.clubDetails[0]
			: null;
	const clubManager = clubDetails?.clubManager || club.manager || "N/A";
	const clubManagerSince = clubDetails?.clubManagerSince ?? club.managerSince;
	const formatManagerSince = (value) => {
		if (typeof value === "number") return String(value);
		if (typeof value !== "string") return null;

		const isoDateMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
		return isoDateMatch
			? `${isoDateMatch[3]}/${isoDateMatch[2]}/${isoDateMatch[1]}`
			: value;
	};
	const managerSinceDisplay =
		club.currentPrem && clubManager !== "N/A"
			? formatManagerSince(clubManagerSince)
			: null;
	const clubInfoItems = [
		{
			label: "Nickname",
			value:
				Array.isArray(club.clubDetails) &&
				club.clubDetails.length > 0 &&
				club.clubDetails[0].clubNickname
					? club.clubDetails[0].clubNickname
					: club.teamNickname,
		},
		{
			label: "Founded",
			value:
				Array.isArray(club.clubDetails) &&
				club.clubDetails.length > 0 &&
				club.clubDetails[0].clubFounded
					? club.clubDetails[0].clubFounded
					: club.yearFounded,
		},
		{
			label: "Manager",
			value: managerSinceDisplay
				? <ManagerSince manager={clubManager} since={managerSinceDisplay} />
				: clubManager,
		},
	];
	const stadiumItems = [
		{
			label: "Stadium Name",
			value:
				stadiumDetails?.stadiumName
					? stadiumDetails.stadiumName
					: club.stadium,
		},
		{ label: "Stadium Capacity", value: capacityValue },
		{
			label: "Stadium Opened",
			value:
				stadiumDetails?.stadiumOpened
					? stadiumDetails.stadiumOpened
					: "N/A",
		},
		{
			label: "Stadium Location",
			value: stadiumGoogleMapsUrl
				? "View on Google Maps"
				: "N/A",
			href: stadiumGoogleMapsUrl,
		},
	];
	const leaguePerformance =
		Array.isArray(club.leaguePerformanceDetails) && club.leaguePerformanceDetails.length > 0
			? club.leaguePerformanceDetails[0]
			: null;
	const formatResultWithSeason = (value) => {
		if (typeof value !== "string") return value ?? "N/A";
		const match = value.match(/^(.*)\s\(([^)]+)\)$/);
		if (!match) return value;
		const mainText = match[1]?.trim();
		const seasonText = match[2]?.trim();
		if (!mainText || !seasonText) return value;

		return (
			<>
				{mainText}
				<span className="text-xs opacity-50"> ({seasonText})</span>
			</>
		);
	};
	const biggestWinRaw = leaguePerformance?.biggestWin ?? club.biggestWin ?? "N/A";
	const biggestDefeatRaw = leaguePerformance?.biggestLoss ?? club.biggestLoss ?? "N/A";
	const premierItems = [
		{ label: "Current Premier League Team", value: club.currentPrem ? "Yes" : "No" },
		{
			label: "Seasons in Premier League",
			value: (
				<>
					{seasonsInPremierLeague}
					<span className="text-xs opacity-50"> of {premierLeagueYears.length}</span>
				</>
			),
		},
		{ label: "Premier League Titles", value: premierLeagueTitles },
		{ label: "Best Premier League Finish", value: bestPositionDisplay },
		{ label: "Lowest Premier League Position", value: lowestPositionDisplay },
		{ label: "Relegations", value: relegations },
		{ label: "Biggest Win", value: formatResultWithSeason(biggestWinRaw) },
		{ label: "Biggest Defeat", value: formatResultWithSeason(biggestDefeatRaw) },
	];

	return (
		<div className={`${globalPageStyles} bg-gradient-to-b from-slate-100 via-slate-50 to-white text-epl [&>header]:mb-0! [&>header]:bg-epl-500 [&>header]:text-white [&>footer]:bg-epl [&>footer]:text-white`}>
			<Header />
			<main className="w-full text-epl">
				<section className="w-full bg-white">
					<div className="flex flex-col items-center px-6 py-8 text-center lg:py-16">
						<Image
							src={logoSrc}
							alt={club.teamName}
							width={240}
							height={240}
							loading="eager"
							className="size-24 object-contain lg:size-48"
						/>
						<h1 className="mt-4 text-3xl md:text-4xl xl:text-5xl font-bold tracking-tight">{club.teamName}</h1>
					</div>
					<div className="h-1.5 w-full bg-gradient-to-r from-epl-500 via-amber-400 to-teal-400" />
				</section>
				<PremierLeagueBreadcrumbs trail={[{ label: "All Clubs", href: `${premierLeagueHubUrl}/all-clubs` }]} current={club.teamName} />
				<div className="mx-auto w-full max-w-330 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
					<details open className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 mb-6">
						<summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
							<h2 className="text-lg font-bold text-epl-700">Club Information</h2>
							<DisclosureCaret />
						</summary>
						<div className="mt-4">
							<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
								{clubInfoItems.map((item) => (
									<li key={item.label} className={cardClass}>
										<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
										<p className="mt-2 text-base font-semibold leading-snug">{item.value}</p>
									</li>
								))}
							</ul>
							<div className={`${cardClass} text-left mt-4`}>
								<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Club Blurb</p>
								<p className="mt-2 text-sm leading-relaxed">{clubBlurb || "N/A"}</p>
							</div>
						</div>
					</details>

					<details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 mb-6">
						<summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
							<h2 className="text-lg font-bold text-epl-700">Stadium Information</h2>
							<DisclosureCaret />
						</summary>
						<div className="mt-4">
							<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
								{stadiumItems.map((item) => (
									<li key={item.label}>
										{item.href ? (
											<a href={item.href} target="_blank" rel="noopener noreferrer" className={`${cardClass} block h-full transition-colors hover:border-epl-300 hover:bg-epl-50`}>
												<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
												<p className="mt-2 inline-flex items-center gap-2 text-base font-semibold leading-snug text-epl-700">
													{item.value}
													<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
														<path d="M13 5h6v6" />
														<path d="M10 14 19 5" />
														<path d="M19 14v5H5V5h5" />
													</svg>
												</p>
											</a>
										) : (
											<div className={`${cardClass} h-full`}>
												<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
												<p className="mt-2 text-base font-semibold leading-snug">{item.value}</p>
											</div>
										)}
									</li>
								))}
							</ul>
						</div>
					</details>

					<details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
						<summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
							<h2 className="text-lg font-bold text-epl-700">Premier League Information</h2>
							<DisclosureCaret />
						</summary>
						<div className="mt-4">
							<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
								{premierItems.map((item) => (
									<li key={item.label} className={cardClass}>
										<p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
										<p className="mt-2 text-base font-semibold leading-snug">{item.value}</p>
									</li>
								))}
							</ul>
							<ClubFinishesChart seasons={splitSeasonObject} clubName={club.teamName} premierLeagueYears={premierLeagueYears} />
						</div>
					</details>
					{lastUpdated ? (
						<p className="mt-4 text-center text-xs italic text-slate-500">
							Page last updated {lastUpdated}
						</p>
					) : null}
				</div>
			</main>
			<Footer />
		</div>
	);
}

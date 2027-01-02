import Image from "next/image";
import Header from "@/components/header/_Header";
import Footer from "@/components/footer/_Footer";
import H1 from "@/components/typography/H1_Span";
import PageIntro from "@/components/site_elements/Page_Intro";
import TournamentGroups from "@/components/projects/football/TournamentGroups";
import Euro2028Data from "@/data/data_for__euro2028.json";
import { globalPageStyles, globalWrapperFixedWidth } from "@/variables/Styles";

const keyStats = [
	{ label: "Teams", value: "24" },
	{ label: "Groups", value: "6" },
	{ label: "Host Nations", value: "5" },
	{ label: "Places Pending", value: "24" },
];

const hostNations = [
	{ name: "England", flag: "/country-flags/en.svg" },
	{ name: "Republic of Ireland", flag: "/country-flags/ie.svg" },
	{ name: "Northern Ireland", flag: "/country-flags/gb-nir.svg" },
	{ name: "Scotland", flag: "/country-flags/gb-sct.svg" },
	{ name: "Wales", flag: "/country-flags/gb-wls.svg" },
];

export const metadata = {
	title: "European Championships 2028",
	description: "European Championships 2028 tournament hub with the host nations and qualification structure.",
};

export default function Page_EuropeanChampionships2028() {
	return (
		<div className={`${globalPageStyles} bg-linear-to-b from-blue-950 via-indigo-950 to-slate-950 text-slate-100 [&>footer]:text-slate-100 [&>header]:text-white`}>
			<Header />
			<main className={globalWrapperFixedWidth}>
				<H1 text="European Championships 2028" other_classes="mb-8!" />
				<section className="mb-8 rounded-2xl border border-white/15 bg-gradient-to-r from-blue-500/20 via-indigo-400/15 to-violet-500/15 p-6 shadow-2xl shadow-blue-950/30 lg:p-8">
					<div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-center">
						<div className="lg:col-span-2">
							<h2 className="text-lg font-semibold uppercase tracking-em-20 text-blue-100">Tournament Hub</h2>
							<p className="mt-3 max-w-3xl text-sm/6 text-slate-100/90 lg:text-base/7">The 24-team tournament is taking shape across the UK and Republic of Ireland. This planning view keeps the six group tables ready while the qualification and final draw data is still to be confirmed.</p>
						</div>
						<div className="flex flex-wrap gap-2 lg:justify-end">
							{hostNations.map((host) => (
								<span key={host.name} className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs tracking-wide">
									<Image src={host.flag} alt="" width={16} height={16} className="h-auto w-4" />
									{host.name}
								</span>
							))}
						</div>
					</div>
					<div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
						{keyStats.map((stat) => (
							<div key={stat.label} className="rounded-xl border border-white/20 bg-slate-950/35 px-4 py-3 text-center">
								<p className="text-xl font-bold leading-none text-white lg:text-2xl">{stat.value}</p>
								<p className="mt-2 text-xxs uppercase tracking-wider text-slate-300">{stat.label}</p>
							</div>
						))}
					</div>
				</section>
				<PageIntro
					text="A European Championships 2028 hub based on the World Cup tournament layout. Groups currently use neutral placeholders and are ready to receive qualified teams and results as the tournament approaches."
					classes_text_colour="text-slate-100"
					classes_text_alignment="text-center"
					classes_font_sizes="text-xs/5 lg:text-sm/6"
					classes_font_styling="font-medium tracking-wider"
					classes_width="max-w-225"
					classes_margin="mb-12"
				/>
				<TournamentGroups
					teams={Euro2028Data.Euro2028Teams}
					qualificationNote="Group positions and qualification data will be added after the draw."
				/>
			</main>
			<Footer />
		</div>
	);
}

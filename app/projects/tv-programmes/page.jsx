import Header from "@/components/header/_Header";
import Footer from "@/components/footer/_Footer";
import IconMovies from "@/components/icons/IconMovies";
import PageIntro from "@/components/site_elements/Page_Intro";
import TVProgrammesDatabase from "@/components/projects/tv-programmes/TVProgrammesDatabase";
import { globalPageStyles, globalWrapperFixedWidth } from "@/variables/Styles";

export const metadata = {
	title: "TV Programmes Database",
	description: "A searchable database of watched, currently watching, and recommended television programmes.",
};

export default function Page_TVProgrammes() {
	return (
		<div className={`${globalPageStyles} relative overflow-hidden bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_38%,#020617_100%)] text-slate-300`}>
			<div className="pointer-events-none absolute inset-x-0 top-0 h-120 bg-[radial-gradient(ellipse_at_top,rgba(232,121,249,0.1),transparent_68%)]" />
			<Header />
			<main className={globalWrapperFixedWidth}>
				<section className="w-full max-w-450 rounded-3xl border border-white/8 bg-slate-950/35 p-4 shadow-2xl shadow-black/20 backdrop-blur-sm md:p-6 lg:p-8">
					<div className="mx-auto mb-4 w-fit rounded-full border border-fuchsia-300/20 bg-fuchsia-300/8 px-4 py-1.5 text-xxs uppercase tracking-em-24 text-fuchsia-200/90">
						Now Streaming
					</div>
					<div className="my-4 flex items-center justify-center">
						<div className="inline-flex items-center gap-3">
							<IconMovies classes="size-5 fill-fuchsia-300/90 lg:size-7" />
							<h1 className="m-0 text-balance text-center text-2xl font-semibold leading-tight tracking-wide text-slate-50 md:text-4xl">
								TV Programmes
							</h1>
						</div>
					</div>
					<PageIntro
						text="A companion to the Movies Database for keeping track of watched series, current watches, and programmes on the watchlist."
						text_colour="text-slate-200"
						other_classes="text-xs text-balance text-center leading-5 font-light md:text-sm md:mb-12 xl:pb-4"
					/>
					<TVProgrammesDatabase />
				</section>
			</main>
			<Footer />
		</div>
	);
}

import Header from "@/components/header/_Header";
import IconMovies from "@/components/icons/IconMovies";
import PageIntro from "@/components/site_elements/Page_Intro";
import Footer from "@/components/footer/_Footer";
import FeaturedMovieSpotlight from "@/components/projects/movies-database/FeaturedMovieSpotlight";
import MoviesWatched from "@/components/projects/movies-database/MoviesWatched";
import MoviesToWatch from "@/components/projects/movies-database/MoviesToWatch";
import { globalPageStyles, globalWrapperFixedWidth } from "@/variables/Styles";
import { watchedMoviesLength, unwatchedMoviesLength } from "@/variables/ProjectMovies";
const pageStyles = "relative overflow-hidden bg-[radial-gradient(circle_at_top,#1e293b_0%,#0f172a_34%,#020617_100%)] text-slate-300";
const pageIntroText = `This is the list of movies watched by the PP Movie Club. In total, we have watched ${watchedMoviesLength} movies and currently, there are ${unwatchedMoviesLength} movies on the watchlist.`;

export default function Page_MoviesDatabase() {
	return (
		<div className={`${globalPageStyles} ${pageStyles}`}>
			<div className="pointer-events-none absolute inset-x-0 top-0 h-120 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.08),transparent_68%)]" />
			<Header />
			<main className={globalWrapperFixedWidth}>
				<section className="w-full max-w-450 rounded-3xl border border-white/8 bg-slate-950/35 p-4 shadow-2xl shadow-black/20 backdrop-blur-sm md:p-6 lg:p-8">
					<div className="mx-auto mb-4 w-fit rounded-full border border-amber-300/20 bg-amber-300/8 px-4 py-1.5 text-xxs uppercase tracking-em-24 text-amber-200/90">
						Now Showing
					</div>
					<div className="my-4 flex items-center justify-center title-icon">
						<div className="inline-flex items-center gap-3">
							<IconMovies classes="size-5 fill-amber-300/90 lg:size-7" />
							<h1 className="m-0 text-balance text-center text-2xl leading-tight font-semibold tracking-wide text-slate-50 md:text-4xl">
								Movies Database
							</h1>
						</div>
					</div>
					<PageIntro 
					  text={pageIntroText}
					  text_colour="text-slate-200" 
					  other_classes="text-xs text-balance text-center leading-5 font-light md:text-sm md:mb-12 xl:pb-4"
					/>

					<div className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:mb-10">
						<div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2">
							<div className="flex flex-col justify-center rounded-2xl bg-slate-800/45 p-4 text-center ring-1 ring-inset ring-white/5">
								<p className="text-xxs uppercase tracking-em-16 text-slate-400">Watched</p>
								<p className="mt-1 text-sm font-semibold text-amber-200 lg:text-lg">{watchedMoviesLength}</p>
							</div>
							<div className="flex flex-col justify-center rounded-2xl bg-slate-800/45 p-4 text-center ring-1 ring-inset ring-white/5">
								<p className="text-xxs uppercase tracking-em-16 text-slate-400">Watchlist</p>
								<p className="mt-1 text-sm font-semibold text-amber-200 lg:text-lg">{unwatchedMoviesLength}</p>
							</div>
							<div className="flex flex-col justify-center rounded-2xl bg-slate-800/45 p-4 text-center ring-1 ring-inset ring-white/5">
								<p className="text-xxs uppercase tracking-em-16 text-slate-400">Database</p>
								<p className="mt-1 text-sm font-semibold text-amber-200 lg:text-lg">{watchedMoviesLength + unwatchedMoviesLength}</p>
							</div>
							<div className="flex flex-col justify-center rounded-2xl bg-slate-800/45 p-4 text-center ring-1 ring-inset ring-white/5">
								<p className="text-xxs uppercase tracking-em-16 text-slate-400">Source</p>
								<p className="mt-1 text-sm font-semibold text-amber-200 lg:text-lg">IMDb</p>
							</div>
						</div>

						<FeaturedMovieSpotlight />
					</div>

					<div className="movies-mini-nav mb-8 max-sm:mt-4 xl:mb-10">
						<div className="flex flex-wrap items-center justify-center gap-2.5">
							<p className="text-xxs uppercase tracking-em-22 text-slate-500">Sections</p>
							<a className="rounded-full bg-amber-300/12 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-amber-100 ring-1 ring-inset ring-amber-200/15 transition-all duration-300 hover:bg-amber-300/20" href="#watched-movies">Watched</a>
							<a className="rounded-full bg-amber-300/12 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-amber-100 ring-1 ring-inset ring-amber-200/15 transition-all duration-300 hover:bg-amber-300/20" href="#to-watch">Watchlist</a>
						</div>
						<div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
							<p className="text-xxs uppercase tracking-em-22 text-slate-500">Franchises</p>
							<a className="rounded-full bg-white/5 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-slate-300 ring-1 ring-inset ring-white/8 transition-all duration-300 hover:bg-white/10 hover:text-slate-100" href="/projects/movies-database/the-matrix">The Matrix</a>
							<a className="rounded-full bg-white/5 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-slate-300 ring-1 ring-inset ring-white/8 transition-all duration-300 hover:bg-white/10 hover:text-slate-100" href="/projects/movies-database/batman">Batman</a>
							<a className="rounded-full bg-white/5 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-slate-300 ring-1 ring-inset ring-white/8 transition-all duration-300 hover:bg-white/10 hover:text-slate-100" href="/projects/movies-database/iron-man">Iron Man</a>
							<a className="rounded-full bg-white/5 px-4 py-2 text-xxs-plus uppercase tracking-em-18 text-slate-300 ring-1 ring-inset ring-white/8 transition-all duration-300 hover:bg-white/10 hover:text-slate-100" href="/projects/movies-database/deadpool">Deadpool</a>
						</div>
					</div>

					<MoviesWatched />
					<MoviesToWatch />
				</section>
			</main>
			<Footer />
		</div>
	);
}
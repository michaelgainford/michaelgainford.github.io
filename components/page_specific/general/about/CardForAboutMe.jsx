import Image from "next/image";
import { sharedHeadingStyles } from "@/variables/Styles";
import Button from "@/components/buttons/Button";
import { urlForMyCredlyPage } from "@/variables/Paths";

export default function Component_CardAboutMe() {
	return (
		<div
			data-card="about-me"
			className="flex flex-col items-center col-span-12 py-12 text-xs transition-all duration-500 border rounded-sm xxs:px-6 md:p-8 border-slate-500/10 hover:bg-slate-500/10 group/about hover:border-slate-300 2xl:py-16"
		>
			<div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
				<div className="min-w-0">
					<h1
						className={`${sharedHeadingStyles} group-hover/about:border-slate-300 lg:mx-0 lg:text-left`}
					>
						About Me
					</h1>
					<p className="max-lg:px-4 text-center text-sm/5 lg:text-left lg:text-lg/8">
						My name is Michael. I am Frontend Developer with over 15 years
						experience in a wide range of frontend technologies. I am passionate
						about creating beautiful and functional websites that are easy to use
						and accessible to all users. I regularly keep up to date with the latest
						web technologies and best practices to ensure that I am always
						delivering the best possible solutions to my clients. I am always
						looking for new opportunities to work on exciting projects and expand my
						skillset.
					</p>
					<div className="mt-8 flex flex-col justify-center gap-4 max-lg:px-4 sm:flex-row lg:mt-12 lg:justify-start">
						<Button
							href="#socials"
							label="Connect"
							title="Connect"
							ariaLabel="Connect"
							background_colour="bg-slate-800"
							border_colour="border-slate-700"
							hover_background_colour="hover:bg-slate-300"
							text_colour="text-current"
							hover_text_colour="hover:text-slate-900 ml-0 mx-auto lg:mx-0"
							after=""
							other_classes="max-md:w-full"
							target=""
						/>
						<Button
							href={urlForMyCredlyPage}
							label="Certifications"
							target="_blank"
							title="Certifications"
							ariaLabel="Certifications"
							background_colour="bg-slate-800"
							border_colour="border-slate-700"
							hover_background_colour="hover:bg-slate-300"
							text_colour="text-current"
							hover_text_colour="hover:text-slate-900 ml-0 mx-auto lg:mx-0"
							after=""
							other_classes="max-md:w-full"
						/>
					</div>
				</div>
				<div className="mx-auto w-full max-w-lg">
					<Image
						src="/illustrations/developer-at-work.svg"
						alt="Illustration of a developer working at a laptop"
						width={640}
						height={520}
						sizes="(max-width: 1024px) 90vw, 40vw"
						unoptimized
						loading="eager"
						className="h-auto w-full"
					/>
				</div>
			</div>
		</div>
	);
}

{/* Top level layout import styles for all pages */}
import "./globals.css";

{/* Top level component imports for all pages */}
import BackToTopButton from "@/components/buttons/BackToTopButton";
import SeasonalEffects from "@/components/seasonal";
import ThemeToggle from "@/components/theme/ThemeToggle";
import Script from "next/script";

{/* This is my default metadata for pages that don't have any metadata */}
export const metadata = {
	title: "Front End Developer, Merseyside, England | michaelGainford.dev",
	description: "Michael's Web Dev Playground",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth bg-slate-900" data-scroll-behavior="smooth" data-theme="dark" suppressHydrationWarning>
			<body className="top font-sans">
				{children}	
				<ThemeToggle />
				<BackToTopButton />
				<SeasonalEffects />
				<Script id="theme-preference" strategy="beforeInteractive">
					{`if (localStorage.getItem("site-theme") === "light") document.documentElement.dataset.theme = "light";`}
				</Script>
			</body>
		</html>
	);
}

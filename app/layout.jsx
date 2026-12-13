{/* Top level layout import styles for all pages */}
import "./globals.css";

{/* Top level component imports for all pages */}
import BackToTopButton from "@/components/buttons/BackToTopButton";
import SeasonalEffects from "@/components/seasonal";

{/* This is my default metadata for pages that don't have any metadata */}
export const metadata = {
	title: "Front End Developer, Merseyside, England | michaelGainford.dev",
	description: "Michael's Web Dev Playground",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth bg-slate-900" data-scroll-behavior="smooth">
			<body className="top font-sans">
				{children}	
				<BackToTopButton />
				<SeasonalEffects />
			</body>
		</html>
	);
}

{/********************************
  ICON IMPORTS
*********************************/}
import Icon_Batman from "@/components/icons/IconBatman";
import Icon_Deadpool from "@/components/icons/IconDeadpool";
import Icon_IronMan from "@/components/icons/IconIronMan";
import Icon_Earth from "@/components/icons/IconEarth";
import Icon_Football from "@/components/icons/IconFootball";
import Icon_Gamepad from "@/components/icons/IconGamepad";
import Icon_GitHub from "@/components/icons/IconGithub";
import Icon_Laptop from "@/components/icons/IconLaptop";
import Icon_Laugh from "@/components/icons/IconLaugh";
import Icon_LinkedIn from "@/components/icons/IconLinkedIn";
import Icon_Movies from "@/components/icons/IconMovies";
import Icon_Pill from "@/components/icons/IconPill";
import Icon_Planet from "@/components/icons/IconPlanet";
import Icon_PremierLeagueSimple from "@/components/icons/IconPremierLeagueLogoSimple";
import Icon_Quote from "@/components/icons/IconQuote";
import Icon_Euro2024 from "@/components/icons/IconEuro2024";


{/********************************
  PROJECTS
*********************************/}
// Desktop icon heights compensate for whitespace within each SVG viewBox.
const dataForAllProjects = [
  {
    name: "Dev Resources",
    href: "/web-development/dev-resources",
    icon: Icon_Laptop,
    color: "text-slate-300",
    bg: "bg-teal-900/80",
    border: "border-teal-700/50",
    divider: "divide-teal-700",
    hover: "hover:bg-teal-800",
    card_colour: "text-slate-300",
    group: "group/resources",
    groupHover: "group-hover/resources:fill-slate-100 group-hover/resources:text-slate-100",
    description: "A collection of useful resources for web developers and designers.",
    category: "web dev",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      iconColour: "text-green-300",
      desktopIconHeight: "lg:h-[50.3px]"
    }
  },
  {
    name: "World Cup 2026",
    href: "/projects/football/competitions/world-cup-2026",
    icon: Icon_Football,
    color: "text-slate-100",
    bg: "bg-sky-900/80",
    border: "border-sky-700",
    divider: "divide-sky-700",
    hover: "hover:bg-sky-800",
    card_colour: "text-slate-100",
    group: "group/world-cup",
    groupHover: "group-hover/world-cup:fill-slate-900 group-hover/world-cup:text-slate-100",
    description: "A page dedicated to the 2026 FIFA World Cup.",
    category: "football",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: true
    },
    projectsCard: {
      textColour: "text-slate-100"
    }
  },
  {
    name: "European Championships 2028",
    href: "/projects/football/competitions/european-championships-2028",
    icon: Icon_Euro2024,
    color: "text-blue-100",
    bg: "bg-blue-950/80",
    border: "border-blue-700",
    divider: "divide-blue-700",
    hover: "hover:bg-blue-900",
    card_colour: "text-blue-100",
    group: "group/euro-2028",
    groupHover: "group-hover/euro-2028:fill-blue-100 group-hover/euro-2028:text-blue-100",
    description: "A planning hub for the 2028 European Championships.",
    category: "football",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-blue-100",
      iconColour: "text-blue-300"
    }
  },
  {
    name: "Fortnite",
    href: "/projects/gaming/fortnite",
    icon: Icon_Gamepad,
    color: "text-slate-200",
    bg: "bg-fn-dark-blue/90",
    border: "border-fn-dark-blue",
    divider: "divide-slate-700",
    hover: "hover:bg-fn-dark-blue",
    card_colour: "text-slate-300",
    description: "A page dedicated to the video game Fortnite.",
    category: "gaming",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      iconColour: "text-sky-300",
      desktopIconHeight: "lg:h-[81.7px]"
    } 
  },
  {
    name: "Jokes",
    href: "/projects/jokes",
    icon: Icon_Laugh,
    color: "text-slate-300",
    card_colour: "text-slate-300",
    bg: "bg-rose-900/90",
    border: "border-rose-700",
    divider: "divide-rose-700",
    hover: "hover:bg-rose-800",
    group: "group/jokes",
    groupHover: "group-hover/jokes:fill-slate-100 group-hover/jokes:text-slate-100",
    description: "A collection of one-liner jokes. I bet (at least) one will make you laugh.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      iconColour: "text-red-300",
      desktopIconHeight: "lg:h-[45.4px]"
    }
  },
  {
    name: "Movies Database",
    href: "/projects/movies-database",
    icon: Icon_Movies,
    color: "text-slate-300",
    card_colour: "text-slate-300",
    bg: "bg-black/30",
    border: "border-black/40",
    divider: "divide-gray-700",
    hover: "hover:bg-black/20",
    group: "group/movies",
    groupHover: "group-hover/movies:fill-slate-100 group-hover/movies:text-slate-100",
    description: "A database of movies watched or to watch by the Pigeon & Parrot Movie Club (PPMC).",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: true,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      desktopIconHeight: "lg:h-[53px]"
    }
  },
  {
    name: "TV Programmes",
    href: "/projects/tv-programmes",
    icon: Icon_Movies,
    color: "text-fuchsia-200",
    card_colour: "text-fuchsia-100",
    bg: "bg-indigo-950/80",
    border: "border-fuchsia-700/40",
    divider: "divide-fuchsia-700/40",
    hover: "hover:bg-indigo-900",
    group: "group/tv-programmes",
    groupHover: "group-hover/tv-programmes:fill-fuchsia-100 group-hover/tv-programmes:text-fuchsia-100",
    description: "A searchable database of watched, currently watching, and recommended TV programmes.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-fuchsia-100",
      iconColour: "text-fuchsia-300",
      desktopIconHeight: "lg:h-[53px]"
    }
  },
  {
    name: "The Matrix",
    href: "/projects/movies-database/the-matrix",
    icon: Icon_Pill,
    color: "text-green-200",
    card_colour: "text-green-100",
    bg: "bg-black/70",
    border: "border-green-400/30",
    divider: "divide-green-700/60",
    hover: "hover:bg-green-950/40",
    group: "group/matrix",
    groupHover: "group-hover/matrix:fill-green-200 group-hover/matrix:text-green-100",
    description: "A dedicated page for The Matrix with key themes, cast highlights, quotes, and iconic scenes.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-green-100",
      desktopIconHeight: "lg:h-[49.1px]"
    }
  },
  {
    name: "Batman",
    href: "/projects/movies-database/batman",
    icon: Icon_Batman,
    color: "text-amber-200",
    card_colour: "text-amber-100",
    bg: "bg-black/70",
    border: "border-amber-400/30",
    divider: "divide-amber-700/60",
    hover: "hover:bg-amber-950/40",
    group: "group/batman",
    groupHover: "group-hover/batman:fill-amber-200 group-hover/batman:text-amber-100",
    description: "A dedicated Batman page with films, cast highlights, quotes, and iconic scenes.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-amber-100",
      desktopIconHeight: "lg:h-[76.5px]"
    }
  },
  {
    name: "Iron Man",
    href: "/projects/movies-database/iron-man",
    icon: Icon_IronMan,
    color: "text-red-200",
    card_colour: "text-red-100",
    bg: "bg-black/70",
    border: "border-red-400/30",
    divider: "divide-red-700/60",
    hover: "hover:bg-red-950/40",
    group: "group/ironman",
    groupHover: "group-hover/ironman:fill-red-200 group-hover/ironman:text-red-100",
    description: "A dedicated Iron Man page with films, cast highlights, quotes, and iconic scenes.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-red-100"
    }
  },
  {
    name: "Deadpool",
    href: "/projects/movies-database/deadpool",
    icon: Icon_Deadpool,
    color: "text-rose-200",
    card_colour: "text-rose-100",
    bg: "bg-black/70",
    border: "border-rose-400/30",
    divider: "divide-rose-700/60",
    hover: "hover:bg-rose-950/40",
    group: "group/deadpool",
    groupHover: "group-hover/deadpool:fill-rose-200 group-hover/deadpool:text-rose-100",
    description: "A dedicated Deadpool page with films, cast highlights, quotes, and iconic scenes.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-rose-100"
    }
  },
  {
    name: "Quotes",
    href: "/projects/quotes",
    icon: Icon_Quote,
    color: "text-slate-200",
    card_colour: "text-slate-300",
    bg: "bg-sky-700/90",
    border: "border-sky-500",
    divider: "divide-sky-500",
    hover: "hover:bg-sky-800",
    description: "A collection of motivational and inspirational quotes to inspire you.",
    category: "fun",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      iconColour: "text-sky-300",
      desktopIconHeight: "lg:h-[80.3px]"
    }
  },
  {
    name: "Premier League",
    href: "/projects/football/competitions/english-premier-league",
    icon: Icon_PremierLeagueSimple,
    color: "text-slate-200",
    card_colour: "text-slate-300",
    bg: "bg-purple-900/90",
    border: "border-purple-400/20",
    hover: "hover:bg-purple-800 hover:border-purple-700",
    divider: "divide-purple-700",
    description: "A project about the English Premier League",
    category: "football",
    projectStatus: {
      underConstruction: false,
      featuredProject: true,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      iconColour: "text-purple-300"
    }
  },
  {
    name: "Space",
    href: "/projects/space",
    icon: Icon_Planet,
    color: "text-slate-200",
    card_colour: "text-slate-300",
    bg: "bg-slate-800/90",
    border: "border-slate-700/50",
    divider: "divide-slate-500",
    hover: "hover:bg-slate-700",
    description: "A project about our solar system and it's 8 planets.",
    category: "space",
    projectStatus: {
      underConstruction: false,
      featuredProject: true,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-300",
      desktopIconHeight: "lg:h-[52.9px]"
    }
  },
  {
    name: "The MAG Premier League",
    href: "/projects/gaming/the-mag-premier-league",
    icon: Icon_Football,
    color: "text-slate-800",
    card_colour: "text-slate-300",
    bg: "bg-[#2BC9BC]",
    border: "border-magpl/20",
    divider: "divide-slate-800",
    hover: "hover:bg-[#2BC9BC]/80",
    description: "An online eFootball competition for the MAG community.",
    category: "gaming",
    projectStatus: {
      underConstruction: false,
      featuredProject: false,
      archived: true
    },
    projectsCard: {
      textColour: "text-slate-300"
    }
  },
  {
    name: "The World",
    href: "/projects/the-world",
    icon: Icon_Earth,
    color: "text-slate-700",
    card_colour: "text-slate-700",
    bg: "bg-linear-to-br from-green-500 to-blue-500",
    border: "border-[#00C9FF]/20",
    divider: "divide-slate-500",
    hover: "hover:bg-[#00C9FF]/80 hover:border-[#00C9FF]/50",
    description: "A project about the countries of the world.",
    category: "geography",
    projectStatus: {
      underConstruction: true,
      featuredProject: true,
      archived: false
    },
    projectsCard: {
      textColour: "text-slate-700",
      iconColour: "text-teal-300"
    }
  },
 /*  {
    name: "Template",
    href: "/",
    featuredProject: false,
    icon: Icon_Template,
    color: "text-slate-200",
    bg: "bg-slate-500",
    border: "border-slate-700",
    divider: "divide-slate-500",
    hover: "hover:bg-slate-700",
    description: "A template for a project",
    category: "template",
    archived: true,
  }, */
];

const featuredProjects = dataForAllProjects.filter(project => project.projectStatus.featuredProject === true);


{/********************************
  SOCIALS
*********************************/}
const socials = [
  {
    name: "GitHub",
    href: "https://github.com/michaelgainford",
    icon: Icon_GitHub
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/michael-gainford/",
    icon: Icon_LinkedIn
  }
]

{/********************************
  WORK IN PROGRESS ITEMS
*********************************/}
const wipItems = [
	{
		title: "Wishlist",
		content: "Making a wishlist.",
		href: "/wip/wishlist"
	},
	{
		title: "Batman",
		content: "Page about Batman. To add within sub directory of movies.",
		href: "/"
	},
	{
		title: "The Matrix",
		content: "Page about The Matrix. To add within sub directory of movies.",
		href: "/"
	},
	{
		title: "Hangman",
		content: "A project to create a hangman game.",
		href: "/"
	}
];

{/********************************
  EXPORTS
*********************************/}
export { 
	dataForAllProjects,
	featuredProjects,
	socials,
	wipItems
};
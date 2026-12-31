import TournamentGroups from "@/components/projects/football/TournamentGroups";
import WorldCup2026TeamDataJSON from "@/data/data_for__worldcup2026.json";

export default function Component_WorldCup2026TournamentInfo() {
	return (
		<TournamentGroups
			teams={WorldCup2026TeamDataJSON.WorldCup2026Teams}
			qualificationNote="Top 2 qualify, plus 8 best 3rd place teams ↑"
		/>
	);
}

"use client";

import { useState } from "react";
import Image from "next/image";

const COLUMNS = ["P", "W", "D", "L", "F", "A", "Pts"];
const TABLE_COLUMNS = "minmax(7.5rem, 1fr) repeat(7, 1.5rem)";
const points = (team) => team.won * 3 + team.drew;
const goalDifference = (team) => team.goalsFor - team.goalsAgainst;
const isTbd = (name) => name.startsWith("TBD");

function sortGroup(teams) {
	return [...teams].sort((left, right) => {
		const pointsDifference = points(right) - points(left);
		if (pointsDifference !== 0) return pointsDifference;
		const goalsDifference = goalDifference(right) - goalDifference(left);
		if (goalsDifference !== 0) return goalsDifference;
		return right.goalsFor - left.goalsFor || left.groupSeeding - right.groupSeeding;
	});
}

export default function TournamentGroups({ teams, qualificationNote }) {
	const [collapsed, setCollapsed] = useState(false);
	const sortedTeams = [...teams].sort((left, right) =>
		left.group.localeCompare(right.group) || left.groupSeeding - right.groupSeeding
	);
	const groups = [...new Set(sortedTeams.map((team) => team.group))];

	return (
		<section className="mb-10 w-full">
			<button
				onClick={() => setCollapsed((previous) => !previous)}
				className="mb-4 flex w-full items-center justify-between rounded-xl border border-sky-200/25 bg-slate-100/10 px-4 py-3 text-left text-slate-100 transition-colors hover:bg-slate-100/15"
				aria-expanded={!collapsed}
			>
				<span className="text-sm font-bold uppercase tracking-em-18">Groups</span>
				<span className={`text-slate-200 transition-transform duration-200 ${collapsed ? "" : "rotate-180"}`}>
					<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
				</span>
			</button>

			{!collapsed && (
				<div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
					{groups.map((group) => {
						const groupTeams = sortGroup(sortedTeams.filter((team) => team.group === group));

						return (
							<div key={group} className="flex w-full self-start flex-col overflow-hidden rounded-lg border border-sky-900/20 bg-slate-50/95 text-blue-950 shadow-lg shadow-blue-950/10">
								<h2 className="px-4 py-3 text-sm font-bold uppercase tracking-wider">Group {group}</h2>
								<div className="overflow-x-auto px-3 pb-4 pt-1">
									<div className="mb-1 grid min-w-67 items-center gap-x-1 border-b border-slate-200 pb-1" style={{ gridTemplateColumns: TABLE_COLUMNS }}>
										<span className="text-xxs font-bold uppercase tracking-wider text-slate-400">Team</span>
										{COLUMNS.map((column) => (
											<span key={column} className={`text-center text-xxs font-bold uppercase tracking-wider ${column === "Pts" ? "text-sky-600" : "text-slate-400"}`}>{column}</span>
										))}
									</div>
									{groupTeams.map((team, index) => (
										<div key={team.name} className={`grid min-w-67 items-center gap-x-1 rounded-sm py-1 ${index < 2 ? "bg-sky-50/60" : ""}`} style={{ gridTemplateColumns: TABLE_COLUMNS }}>
											<span className="flex min-w-0 items-center gap-1.5">
												{team.flag && <Image src={team.flag} alt="" width={18} height={18} className="h-auto w-4.5 shrink-0" />}
												<span className={`block truncate text-xxs ${isTbd(team.name) ? "italic text-slate-500" : "font-semibold text-blue-950"}`}>
													{isTbd(team.name) ? "TBD" : team.name}
												</span>
											</span>
											<span className="text-center text-xxs text-slate-600">{team.played}</span>
											<span className="text-center text-xxs text-slate-600">{team.won}</span>
											<span className="text-center text-xxs text-slate-600">{team.drew}</span>
											<span className="text-center text-xxs text-slate-600">{team.lost}</span>
											<span className="text-center text-xxs text-slate-600">{team.goalsFor}</span>
											<span className="text-center text-xxs text-slate-600">{team.goalsAgainst}</span>
											<span className="text-center text-xxs font-bold text-sky-700">{points(team)}</span>
										</div>
									))}
									<p className="mt-2 text-xxs italic text-slate-400">{qualificationNote}</p>
								</div>
							</div>
						);
					})}
				</div>
			)}
		</section>
	);
}

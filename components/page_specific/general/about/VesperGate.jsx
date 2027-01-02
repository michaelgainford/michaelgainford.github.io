"use client";

import { createContext, useContext, useEffect, useState } from "react";

const VesperGateContext = createContext(null);

export function VesperGateProvider({ children }) {
	const [phase, setPhase] = useState(0);

	useEffect(() => {
		const resetInterruptedPhase = (event) => {
			if (
				event.target instanceof Element &&
				!event.target.closest("[data-vesper-gate]")
			) {
				setPhase((count) => count >= 5 ? count : 0);
			}
		};

		document.addEventListener("click", resetInterruptedPhase, true);

		return () => {
			document.removeEventListener("click", resetInterruptedPhase, true);
		};
	}, []);

	const advancePhase = () => {
		setPhase((count) => Math.min(count + 1, 5));
	};

	return (
		<VesperGateContext.Provider
			value={{
				isOpen: phase >= 5,
				advancePhase
			}}
		>
			{children}
		</VesperGateContext.Provider>
	);
}

export function useVesperGate() {
	const context = useContext(VesperGateContext);

	if (!context) {
		throw new Error("useVesperGate must be used within VesperGateProvider");
	}

	return context;
}

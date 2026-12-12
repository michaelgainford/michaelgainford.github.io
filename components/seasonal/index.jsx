'use client';

import { useEffect, useState } from 'react';
import Component_Snowflakes from './Snowflakes';
import SnowflakeToggle from './SnowflakeToggle';

function isHolidaySeason() {
	const now = new Date();
	const month = now.getMonth(); // 0-indexed, so December is 11
	const day = now.getDate();

	// December 7 through December 31
	if (month === 11 && day >= 7) {
		return true;
	}
	return false;
}

export default function SeasonalEffects() {
	const [isEnabled, setIsEnabled] = useState(true);
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
		const stored = localStorage.getItem('snowflakes-enabled');
		if (stored !== null) {
			setIsEnabled(stored === 'true');
		}
	}, []);

	if (!isHolidaySeason() || !isMounted) {
		return null;
	}

	return (
		<>
			{isEnabled && <Component_Snowflakes />}
			<SnowflakeToggle />
		</>
	);
}

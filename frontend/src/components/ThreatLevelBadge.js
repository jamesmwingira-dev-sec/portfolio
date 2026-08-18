import React, { useRef, useState } from 'react';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

// Loosely inspired by the old color-coded threat advisory scales —
// a fun, purely cosmetic nod for a security-themed portfolio navbar.
const LEVELS = [
    { label: 'LOW', color: '#3fb950' },
    { label: 'GUARDED', color: '#4fd1c5' },
    { label: 'ELEVATED', color: '#f6ad55' },
    { label: 'HIGH', color: '#f78166' },
];

export default function ThreatLevelBadge() {
    const [levelIndex, setLevelIndex] = useState(0);
    const resetTimer = useRef(null);

    const level = LEVELS[levelIndex];

    const handleClick = () => {
        // Cycle up one level on each click...
        setLevelIndex((i) => (i + 1) % LEVELS.length);

        // ...and auto-reset back to LOW after a few seconds, like a false alarm.
        clearTimeout(resetTimer.current);
        resetTimer.current = setTimeout(() => setLevelIndex(0), 2500);
    };

    return (
        <Tooltip title="Click to run a diagnostic 😉" arrow>
            <Chip
                onClick={handleClick}
                size="small"
                icon={
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: level.color,
                            ml: '10px',
                            animation: 'pulse 1.6s ease-in-out infinite',
                            '@keyframes pulse': {
                                '0%, 100%': { opacity: 1 },
                                '50%': { opacity: 0.35 },
                            },
                        }}
                    />
                }
                label={`THREAT LEVEL: ${level.label}`}
                sx={{
                    fontFamily: '"Roboto Mono", monospace',
                    fontSize: 11,
                    letterSpacing: 0.5,
                    color: level.color,
                    borderColor: level.color,
                    backgroundColor: 'transparent',
                    border: '1px solid',
                    cursor: 'pointer',
                    transition: 'color 0.3s ease, border-color 0.3s ease',
                    '& .MuiChip-icon': { ml: '2px' },
                }}
                variant="outlined"
            />
        </Tooltip>
    );
}
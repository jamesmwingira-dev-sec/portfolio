import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * A small fake terminal window that types out a sequence of lines one
 * character at a time, then leaves a blinking cursor on the last line.
 * `lines` is an array of { prompt, text } — prompt defaults to "$".
 */
export default function Terminal({ lines, typingSpeed = 28, lineDelay = 350 }) {
    const [rendered, setRendered] = useState(() => lines.map(() => ''));
    const [visibleCount, setVisibleCount] = useState(1); // how many lines to show at all
    const [doneTyping, setDoneTyping] = useState(false);

    useEffect(() => {
        let cancelled = false;

        async function typeAll() {
            for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
                if (cancelled) return;
                setVisibleCount(lineIndex + 1);
                const full = lines[lineIndex].text;
                for (let charIndex = 1; charIndex <= full.length; charIndex++) {
                    if (cancelled) return;
                    await new Promise((r) => setTimeout(r, typingSpeed));
                    setRendered((prev) => {
                        const next = [...prev];
                        next[lineIndex] = full.slice(0, charIndex);
                        return next;
                    });
                }
                await new Promise((r) => setTimeout(r, lineDelay));
            }
            if (!cancelled) setDoneTyping(true);
        }

        typeAll();
        return () => {
            cancelled = true;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Box
            sx={{
                fontFamily: '"Roboto Mono", "Courier New", monospace',
                backgroundColor: '#0d1117',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 2,
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                overflow: 'hidden',
                maxWidth: 560,
            }}
        >
            {/* title bar */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.5,
                    py: 1,
                    backgroundColor: '#161b22',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#27c93f' }} />
                <Typography sx={{ ml: 1.5, fontSize: 12, color: 'text.secondary', fontFamily: 'inherit' }}>
                    james@portfolio: ~
                </Typography>
            </Box>

            {/* body */}
            <Box sx={{ p: 2.5, minHeight: 150 }}>
                {lines.slice(0, visibleCount).map((line, i) => (
                    <Box key={i} sx={{ display: 'flex', gap: 1, mb: 0.5, minHeight: '1.4em' }}>
                        <Typography sx={{ color: 'primary.main', fontFamily: 'inherit', fontSize: 15, whiteSpace: 'nowrap' }}>
                            {line.prompt || '$'}
                        </Typography>
                        <Typography sx={{ color: 'text.primary', fontFamily: 'inherit', fontSize: 15, wordBreak: 'break-word' }}>
                            {rendered[i]}
                            {i === visibleCount - 1 && <Cursor />}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

function Cursor() {
    return (
        <Box
            component="span"
            sx={{
                display: 'inline-block',
                width: '8px',
                height: '1em',
                backgroundColor: 'primary.main',
                ml: 0.5,
                verticalAlign: 'text-bottom',
                animation: 'blink 1s steps(1) infinite',
                '@keyframes blink': {
                    '50%': { opacity: 0 },
                },
            }}
        />
    );
}
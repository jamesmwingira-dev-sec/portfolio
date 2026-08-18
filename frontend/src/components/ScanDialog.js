import React, { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const SCAN_LOG = [
    { text: 'Initializing scanner...', delay: 350 },
    { text: 'Target: james.dev/projects', delay: 450 },
    { text: 'Checking for SQL injection...', delay: 500 },
    { text: '  → clear', delay: 350, ok: true },
    { text: 'Checking for XSS...', delay: 500 },
    { text: '  → clear', delay: 350, ok: true },
    { text: 'Checking for exposed secrets...', delay: 550 },
    { text: '  → clear', delay: 350, ok: true },
    { text: 'Enumerating public endpoints...', delay: 500 },
    { text: '  → 9 found, all authenticated correctly', delay: 400, ok: true },
    { text: 'Cross-referencing CVE database...', delay: 600 },
    { text: '  → no matches', delay: 350, ok: true },
    { text: 'Scan complete.', delay: 300 },
];

/**
 * A cosmetic "vulnerability scan" animation — a scrolling log with a
 * progress bar that always resolves clean. Purely for-fun theming on a
 * security portfolio; runs entirely client-side and touches nothing real.
 */
export default function ScanDialog({ open, onClose }) {
    const [visibleCount, setVisibleCount] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (!open) {
            setVisibleCount(0);
            setFinished(false);
            return;
        }

        let cancelled = false;

        async function runScan() {
            for (let i = 0; i < SCAN_LOG.length; i++) {
                if (cancelled) return;
                await new Promise((r) => setTimeout(r, SCAN_LOG[i].delay));
                if (cancelled) return;
                setVisibleCount(i + 1);
            }
            if (!cancelled) setFinished(true);
        }

        runScan();
        return () => {
            cancelled = true;
        };
    }, [open]);

    const progress = Math.round((visibleCount / SCAN_LOG.length) * 100);

    return (
        <Dialog
            open={open}
            onClose={finished ? onClose : undefined}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    backgroundColor: '#0d1117',
                    border: '1px solid rgba(255,255,255,0.1)',
                },
            }}
        >
            <DialogContent sx={{ fontFamily: '"Roboto Mono", "Courier New", monospace', p: 3 }}>
                <Typography sx={{ fontFamily: 'inherit', fontSize: 13, color: 'text.secondary', mb: 1.5 }}>
                    $ run security-scan --target=portfolio
                </Typography>

                <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{ mb: 2, height: 6, borderRadius: 1 }}
                />

                <Box sx={{ minHeight: 220, maxHeight: 260, overflowY: 'auto' }}>
                    {SCAN_LOG.slice(0, visibleCount).map((line, i) => (
                        <Typography
                            key={i}
                            sx={{
                                fontFamily: 'inherit',
                                fontSize: 13.5,
                                color: line.ok ? '#3fb950' : 'text.primary',
                                mb: 0.4,
                            }}
                        >
                            {line.text}
                        </Typography>
                    ))}
                </Box>

                {finished && (
                    <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircleIcon sx={{ color: '#3fb950', fontSize: 20 }} />
                        <Typography sx={{ fontFamily: 'inherit', fontSize: 14, color: '#3fb950' }}>
                            0 vulnerabilities found — projects verified below.
                        </Typography>
                    </Box>
                )}
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5 }}>
                <Button variant="contained" onClick={onClose} disabled={!finished}>
                    {finished ? 'View Projects' : 'Scanning…'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
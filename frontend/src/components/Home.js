import React, { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Terminal from './Terminal';
import EasterEggDialog from './EasterEggDialog';
import useTypedSequence from '../hooks/useTypedSequence';

const TERMINAL_LINES = [
    { prompt: '$', text: 'whoami' },
    { prompt: '>', text: 'james — cybersecurity student' },
    { prompt: '$', text: 'cat focus.txt' },
    { prompt: '>', text: 'pentesting · mobile security · secure development' },
    { prompt: '$', text: '_' },
];

export default function Home() {
    const [eggOpen, setEggOpen] = useState(false);

    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

    const handleMatch = useCallback(() => setEggOpen(true), []);
    useTypedSequence('sudo hire-me', handleMatch);

    return (
        <Box
            id="home"
            sx={{
                minHeight: { xs: '90vh', md: '100vh' },
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                background:
                    'radial-gradient(circle at 20% 20%, rgba(79,209,197,0.12), transparent 45%), radial-gradient(circle at 80% 70%, rgba(246,173,85,0.08), transparent 40%)',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={6} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Typography variant="overline" color="primary" sx={{ letterSpacing: 3 }}>
                            Cybersecurity &amp; Software
                        </Typography>
                        <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.4rem', md: '3.2rem' } }}>
                            Hi, I'm James.
                        </Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ mt: 2, maxWidth: 480, fontWeight: 400 }}>
                            I build secure software and break it on purpose — pentesting, mobile
                            security, and full-stack development.
                        </Typography>
                        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                            <Button variant="contained" size="large" onClick={() => scrollTo('projects')}>
                                View Projects
                            </Button>
                            <Button variant="outlined" size="large" onClick={() => scrollTo('contact')}>
                                Get in Touch
                            </Button>
                        </Stack>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: 'block', mt: 3, fontFamily: '"Roboto Mono", monospace', opacity: 0.5 }}
                        >
                            # there's a hidden command somewhere on this page
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Terminal lines={TERMINAL_LINES} />
                    </Grid>
                </Grid>
            </Container>

            <EasterEggDialog
                open={eggOpen}
                onClose={() => setEggOpen(false)}
                onGoToContact={() => {
                    setEggOpen(false);
                    scrollTo('contact');
                }}
            />
        </Box>
    );
}
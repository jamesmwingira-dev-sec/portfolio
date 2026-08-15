import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function Home() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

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
      <Container maxWidth="md">
        <Typography variant="overline" color="primary" sx={{ letterSpacing: 3 }}>
          Cybersecurity &amp; Software
        </Typography>
        <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: '2.4rem', md: '3.5rem' } }}>
          Hi, I'm James.
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mt: 2, maxWidth: 640 }}>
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
      </Container>
    </Box>
  );
}

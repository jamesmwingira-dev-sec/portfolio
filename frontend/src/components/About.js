import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

const FACTS = [
  { label: 'Focus', value: 'Application & mobile security' },
  { label: 'Coursework', value: 'Pentesting, SOC analysis, malware research' },
  { label: 'Currently', value: 'Building projects like this one' },
];

export default function About() {
  return (
    <Box id="about" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom>
          About
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 700, mb: 4 }}>
          I'm a cybersecurity student who likes understanding systems from both
          sides — how they're built, and how they break. My coursework spans
          penetration testing, mobile app security, SOC-style analysis, secure
          coding, and malware detection research, and I like pairing that
          security lens with practical full-stack development.
        </Typography>
        <Grid container spacing={2}>
          {FACTS.map((fact) => (
            <Grid item xs={12} sm={4} key={fact.label}>
              <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderColor: 'rgba(255,255,255,0.1)' }}>
                <Typography variant="overline" color="primary">
                  {fact.label}
                </Typography>
                <Typography sx={{ mt: 0.5 }}>{fact.value}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

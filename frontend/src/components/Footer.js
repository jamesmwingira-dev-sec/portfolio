import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 4, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} James. Built with React &amp; Spring Boot.
        </Typography>
        <Box>
          <IconButton href="https://github.com/your-username" target="_blank" rel="noopener" color="inherit" size="small">
            <GitHubIcon fontSize="small" />
          </IconButton>
          <IconButton href="https://linkedin.com/in/your-profile" target="_blank" rel="noopener" color="inherit" size="small">
            <LinkedInIcon fontSize="small" />
          </IconButton>
          <IconButton href="mailto:you@example.com" color="inherit" size="small">
            <EmailIcon fontSize="small" />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}

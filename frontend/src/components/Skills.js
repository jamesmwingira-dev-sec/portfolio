import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

const SKILL_GROUPS = [
  {
    title: 'Security Tools',
    skills: ['Burp Suite', 'Metasploit', 'Kali Linux', 'REMnux', 'Waydroid'],
  },
  {
    title: 'Malware / Reverse Engineering',
    skills: ['PEiD', 'Detect It Easy', 'pestudio'],
  },
  {
    title: 'Development',
    skills: ['React', 'Spring Boot', 'Java', 'Python', 'MySQL'],
  },
  {
    title: 'Other',
    skills: ['Google Colab / ML pipelines', 'REST APIs', 'Git'],
  },
];

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.paper' }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom>
          Skills
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 700 }}>
          Tools and technologies I work with regularly.
        </Typography>
        <Grid container spacing={3}>
          {SKILL_GROUPS.map((group) => (
            <Grid item xs={12} sm={6} key={group.title}>
              <Paper variant="outlined" sx={{ p: 2.5, height: '100%', borderColor: 'rgba(255,255,255,0.1)' }}>
                <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 600 }}>
                  {group.title}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {group.skills.map((skill) => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" color="primary" />
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

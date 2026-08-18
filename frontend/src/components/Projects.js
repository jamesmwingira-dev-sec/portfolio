import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import SecurityIcon from '@mui/icons-material/Security';
import { api } from '../api';
import ScanDialog from './ScanDialog';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scanOpen, setScanOpen] = useState(false);

  useEffect(() => {
    api
        .getProjects()
        .then(setProjects)
        .catch(() => setError('Could not load projects right now.'))
        .finally(() => setLoading(false));
  }, []);

  return (
      <Box id="projects" sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="h3" gutterBottom>
                Projects
              </Typography>
              <Typography color="text.secondary" sx={{ mb: { xs: 2, sm: 4 }, maxWidth: 700 }}>
                A few things I've built and broken.
              </Typography>
            </Box>
            <Button
                variant="outlined"
                startIcon={<SecurityIcon />}
                onClick={() => setScanOpen(true)}
                sx={{ mt: { xs: 0, sm: 1 } }}
            >
              Run Security Scan
            </Button>
          </Stack>

          {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress size={28} />
              </Box>
          )}

          {error && <Typography color="error">{error}</Typography>}

          {!loading && !error && projects.length === 0 && (
              <Typography color="text.secondary">
                No projects yet — add one from the admin dashboard.
              </Typography>
          )}

          <Grid container spacing={3}>
            {projects.map((project) => (
                <Grid item xs={12} sm={6} key={project.id}>
                  <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderColor: 'rgba(255,255,255,0.1)' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" gutterBottom>
                        {project.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {project.description}
                      </Typography>
                      {project.techStack && (
                          <Stack direction="row" flexWrap="wrap" gap={0.75}>
                            {project.techStack.split(',').map((t) => (
                                <Chip key={t} label={t.trim()} size="small" />
                            ))}
                          </Stack>
                      )}
                    </CardContent>
                    <CardActions sx={{ px: 2, pb: 2 }}>
                      {project.repoUrl && (
                          <Button size="small" startIcon={<GitHubIcon />} href={project.repoUrl} target="_blank" rel="noopener">
                            Code
                          </Button>
                      )}
                      {project.demoUrl && (
                          <Button size="small" startIcon={<LaunchIcon />} href={project.demoUrl} target="_blank" rel="noopener">
                            Live Demo
                          </Button>
                      )}
                    </CardActions>
                  </Card>
                </Grid>
            ))}
          </Grid>
        </Container>

        <ScanDialog open={scanOpen} onClose={() => setScanOpen(false)} />
      </Box>
  );
}
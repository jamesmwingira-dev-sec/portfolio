import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { api } from '../api';
import AddProject from './AddProject';
import ProjectList from './ProjectList';
import Messages from './Messages';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const adminKey = sessionStorage.getItem('adminKey');
  const [tab, setTab] = useState(0);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  const loadProjects = useCallback(() => {
    api.getProjects().then(setProjects).catch(() => {});
  }, []);

  const loadMessages = useCallback(() => {
    if (!adminKey) return;
    api.getMessages(adminKey).then(setMessages).catch(() => {});
  }, [adminKey]);

  useEffect(() => {
    if (!adminKey) {
      navigate('/admin');
      return;
    }
    loadProjects();
    loadMessages();
  }, [adminKey, navigate, loadProjects, loadMessages]);

  const handleLogout = () => {
    sessionStorage.removeItem('adminKey');
    navigate('/admin');
  };

  if (!adminKey) return null;

  return (
    <Box sx={{ minHeight: '100vh', py: 6 }}>
      <Container maxWidth="md">
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h4">Admin Dashboard</Typography>
          <Button onClick={handleLogout} variant="outlined" size="small">
            Log Out
          </Button>
        </Stack>

        <Paper variant="outlined" sx={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <Tab label="Add Project" />
            <Tab label={`Projects (${projects.length})`} />
            <Tab label={`Messages (${messages.length})`} />
          </Tabs>

          <Box sx={{ p: 3 }}>
            {tab === 0 && <AddProject adminKey={adminKey} onAdded={loadProjects} />}
            {tab === 1 && <ProjectList adminKey={adminKey} projects={projects} onChange={loadProjects} />}
            {tab === 2 && <Messages adminKey={adminKey} messages={messages} onChange={loadMessages} />}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

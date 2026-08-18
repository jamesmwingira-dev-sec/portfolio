import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import ThreatLevelBadge from './ThreatLevelBadge';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
      <AppBar
          position="sticky"
          elevation={0}
          sx={{
            backgroundColor: 'rgba(11,15,20,0.85)',
            backdropFilter: 'blur(8px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
      >
        <Toolbar sx={{ maxWidth: 1100, mx: 'auto', width: '100%' }}>
          <Typography
              variant="h6"
              sx={{ flexGrow: 1, fontFamily: '"Space Grotesk", sans-serif', cursor: 'pointer' }}
              onClick={() => scrollTo('home')}
          >
            james<Box component="span" sx={{ color: 'primary.main' }}>.dev</Box>
          </Typography>

          {isMobile ? (
              <>
                <ThreatLevelBadge />
                <IconButton color="inherit" onClick={() => setOpen(true)} sx={{ ml: 1 }}>
                  <MenuIcon />
                </IconButton>
                <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                  <List sx={{ width: 220, pt: 4 }}>
                    {NAV_ITEMS.map((item) => (
                        <ListItemButton key={item.id} onClick={() => scrollTo(item.id)}>
                          <ListItemText primary={item.label} />
                        </ListItemButton>
                    ))}
                  </List>
                </Drawer>
              </>
          ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {NAV_ITEMS.map((item) => (
                    <Button key={item.id} color="inherit" onClick={() => scrollTo(item.id)}>
                      {item.label}
                    </Button>
                ))}
                <Box sx={{ ml: 1 }}>
                  <ThreatLevelBadge />
                </Box>
              </Box>
          )}
        </Toolbar>
      </AppBar>
  );
}
import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function EasterEggDialog({ open, onClose, onGoToContact }) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    backgroundColor: '#0d1117',
                    border: '1px solid',
                    borderColor: 'primary.main',
                    fontFamily: '"Roboto Mono", "Courier New", monospace',
                },
            }}
        >
            <DialogContent sx={{ px: 4, py: 4, textAlign: 'center' }}>
                <Typography sx={{ color: 'primary.main', fontFamily: 'inherit', letterSpacing: 2, mb: 1 }}>
                    [ ACCESS GRANTED ]
                </Typography>
                <Box component="pre" sx={{ color: 'text.secondary', fontFamily: 'inherit', fontSize: 12, m: 0, mb: 2 }}>
                    {`root@portfolio:~# whoami
james — hire me`}
                </Box>
                <Typography color="text.secondary" sx={{ fontFamily: 'inherit', fontSize: 14 }}>
                    You found the hidden command. Nice instincts.
                </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                <Button variant="outlined" onClick={onClose}>
                    Close
                </Button>
                <Button variant="contained" onClick={onGoToContact}>
                    Take me to Contact
                </Button>
            </DialogActions>
        </Dialog>
    );
}
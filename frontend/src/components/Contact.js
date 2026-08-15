import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { api } from '../api';

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', text: '' });

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    try {
      await api.submitContact(form);
      setForm(EMPTY_FORM);
      setSnackbar({ open: true, severity: 'success', text: 'Message sent — thanks for reaching out!' });
    } catch (err) {
      if (err.detail && typeof err.detail === 'object') {
        setErrors(err.detail);
      }
      setSnackbar({ open: true, severity: 'error', text: err.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.paper' }}>
      <Container maxWidth="sm">
        <Typography variant="h3" gutterBottom>
          Contact
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Have a question or an opportunity in mind? Send a message.
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            <TextField
              label="Name"
              value={form.name}
              onChange={handleChange('name')}
              error={Boolean(errors.name)}
              helperText={errors.name}
              fullWidth
              required
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              error={Boolean(errors.email)}
              helperText={errors.email}
              fullWidth
              required
            />
            <TextField
              label="Message"
              value={form.message}
              onChange={handleChange('message')}
              error={Boolean(errors.message)}
              helperText={errors.message}
              multiline
              minRows={4}
              fullWidth
              required
            />
            <Button type="submit" variant="contained" size="large" disabled={submitting} sx={{ alignSelf: 'flex-start' }}>
              {submitting ? 'Sending…' : 'Send Message'}
            </Button>
          </Stack>
        </Box>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}

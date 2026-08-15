import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import { api } from '../api';

const EMPTY = { title: '', description: '', techStack: '', repoUrl: '', demoUrl: '', imageUrl: '' };

export default function AddProject({ adminKey, onAdded }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess(false);
    try {
      await api.addProject(adminKey, form);
      setForm(EMPTY);
      setSuccess(true);
      onAdded && onAdded();
    } catch (err) {
      if (err.detail && typeof err.detail === 'object') setErrors(err.detail);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ maxWidth: 520 }}>
      <Stack spacing={2}>
        {success && <Alert severity="success">Project added.</Alert>}
        <TextField label="Title" value={form.title} onChange={handleChange('title')} error={Boolean(errors.title)} helperText={errors.title} required fullWidth />
        <TextField label="Description" value={form.description} onChange={handleChange('description')} error={Boolean(errors.description)} helperText={errors.description} multiline minRows={3} fullWidth />
        <TextField label="Tech Stack (comma-separated)" value={form.techStack} onChange={handleChange('techStack')} placeholder="React, Spring Boot, MySQL" fullWidth />
        <TextField label="Repo URL" value={form.repoUrl} onChange={handleChange('repoUrl')} fullWidth />
        <TextField label="Demo URL" value={form.demoUrl} onChange={handleChange('demoUrl')} fullWidth />
        <Button type="submit" variant="contained" disabled={submitting} sx={{ alignSelf: 'flex-start' }}>
          {submitting ? 'Adding…' : 'Add Project'}
        </Button>
      </Stack>
    </Box>
  );
}

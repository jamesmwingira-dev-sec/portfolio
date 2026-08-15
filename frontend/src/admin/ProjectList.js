import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Typography from '@mui/material/Typography';
import { api } from '../api';

export default function ProjectList({ adminKey, projects, onChange }) {
  const handleDelete = async (id) => {
    await api.deleteProject(adminKey, id);
    onChange && onChange();
  };

  if (projects.length === 0) {
    return <Typography color="text.secondary">No projects yet.</Typography>;
  }

  return (
    <List>
      {projects.map((p) => (
        <ListItem
          key={p.id}
          divider
          secondaryAction={
            <IconButton edge="end" color="error" onClick={() => handleDelete(p.id)}>
              <DeleteIcon />
            </IconButton>
          }
        >
          <ListItemText primary={p.title} secondary={p.techStack} />
        </ListItem>
      ))}
    </List>
  );
}

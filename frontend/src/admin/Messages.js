import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { api } from '../api';

export default function Messages({ adminKey, messages, onChange }) {
  const handleRead = async (id) => {
    await api.markMessageRead(adminKey, id);
    onChange && onChange();
  };

  const handleDelete = async (id) => {
    await api.deleteMessage(adminKey, id);
    onChange && onChange();
  };

  if (messages.length === 0) {
    return <Typography color="text.secondary">No messages yet.</Typography>;
  }

  return (
    <List>
      {messages.map((m) => (
        <ListItem
          key={m.id}
          divider
          secondaryAction={
            <Stack direction="row" spacing={0.5}>
              {!m.read && (
                <IconButton edge="end" onClick={() => handleRead(m.id)} title="Mark read">
                  <MarkEmailReadIcon fontSize="small" />
                </IconButton>
              )}
              <IconButton edge="end" color="error" onClick={() => handleDelete(m.id)} title="Delete">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          }
        >
          <ListItemText
            primary={
              <Stack direction="row" spacing={1} alignItems="center">
                <span>{m.name}</span>
                <Typography component="span" variant="body2" color="text.secondary">
                  ({m.email})
                </Typography>
                {!m.read && <Chip label="new" size="small" color="primary" />}
              </Stack>
            }
            secondary={m.message}
          />
        </ListItem>
      ))}
    </List>
  );
}

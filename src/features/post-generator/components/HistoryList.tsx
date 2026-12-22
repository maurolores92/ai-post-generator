'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import type { GeneratePostResponse } from '../schema';
import PlatformIcon from './PlatformIcon';

type HistoryListProps = {
  history: GeneratePostResponse[];
  selectedId: string | null;
  onSelect: (post: GeneratePostResponse) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
};

const formatTime = (isoDate: string) =>
  new Date(isoDate).toLocaleString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function HistoryList({ history, selectedId, onSelect, onRemove, onClear }: HistoryListProps) {
  if (history.length === 0) return null;

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.25 }}>
        <Typography variant="subtitle2" component="h3">
          Historial ({history.length})
        </Typography>
        <Button size="small" color="inherit" onClick={onClear} sx={{ color: 'text.secondary' }}>
          Borrar todo
        </Button>
      </Box>
      <List dense disablePadding sx={{ maxHeight: 280, overflowY: 'auto', borderTop: 1, borderColor: 'divider' }}>
        {history.map((post) => (
          <ListItem
            key={post.id}
            disablePadding
            secondaryAction={
              <IconButton edge="end" size="small" aria-label={`Eliminar "${post.input.topic}"`} onClick={() => onRemove(post.id)}>
                <DeleteOutlineRoundedIcon fontSize="small" />
              </IconButton>
            }
          >
            <ListItemButton selected={post.id === selectedId} onClick={() => onSelect(post)}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <PlatformIcon platform={post.input.platform} fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={post.input.topic}
                secondary={formatTime(post.generatedAt)}
                slotProps={{ primary: { noWrap: true } }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

type Props = {
  folder: any;
  onOpen: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function FolderCard({ folder, onOpen, onRename, onDelete }: Props) {
  return (
    <Card sx={{ minWidth: 220 }}>
      <CardContent>
        <Typography variant="h6">{folder.name}</Typography>
        <Typography variant="caption">Created: {new Date(folder.createdAt).toLocaleString()}</Typography>
        <Box mt={1} display="flex" gap={1}>
          <Button variant="contained" size="small" onClick={() => onOpen(folder._id)}>Open</Button>
          <Button variant="outlined" size="small" onClick={() => onRename(folder._id)}>Rename</Button>
          <Button variant="text" size="small" color="error" onClick={() => onDelete(folder._id)}>Delete</Button>
        </Box>
      </CardContent>
    </Card>
  );
}

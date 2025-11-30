import React from 'react';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

type Props = {
  file: any;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function FileRow({ file, onRename, onDelete }: Props) {
  return (
    <ListItem
      secondaryAction={
        <>
          <IconButton edge="end" aria-label="edit" onClick={() => onRename(file._id)}>
            <EditIcon />
          </IconButton>
          <IconButton edge="end" aria-label="delete" onClick={() => onDelete(file._1d)}>
            <DeleteIcon />
          </IconButton>
        </>
      }
    >
      <ListItemText primary={file.name} secondary={file.url} />
    </ListItem>
  );
}

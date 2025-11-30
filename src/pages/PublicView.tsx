import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import FolderIcon from '@mui/icons-material/Folder';

export default function PublicView() {
  const { shareId } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    (async () => {
      try {
        const resp = await api.get(`/public/${shareId}`);
        setData(resp.data.data);
      } catch (err: any) {
        setData({ error: err?.response?.data?.error || 'Failed to load shared resource' });
      }
    })();
  }, [shareId]);

  if (!data) return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h5" sx={{ opacity: 0.6 }}>Loading public view...</Typography>
    </Container>
  );

  if (data.error) return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h5" color="error">{data.error}</Typography>
    </Container>
  );

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      {/* Page Title */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Public Shared {data.resourceType === 'folder' ? 'Folder' : 'File'}
      </Typography>

      {/* Main Card */}
      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 3,
          background: '#fafafa',
          border: '1px solid #e0e0e0'
        }}
      >
        {/* Folder view */}
        {data.resourceType === 'folder' && (
          <>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              <FolderIcon sx={{ mr: 1, color: '#6c63ff' }} />
              {data.folder.name}
            </Typography>

            {/* Files */}
            <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
              Files
            </Typography>

            {data.files.length === 0 ? (
              <Typography sx={{ opacity: 0.6 }}>No files in this folder.</Typography>
            ) : (
              <List sx={{ pl: 1 }}>
                {data.files.map((f: any) => (
                  <ListItem
                    key={f._id}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      p: 1.2,
                      cursor: 'pointer',
                      transition: '0.2s',
                      '&:hover': { background: '#eee' },
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <InsertDriveFileIcon sx={{ mr: 1, color: '#0288d1' }} />
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500 }}
                    >
                      {f.name}
                    </a>
                  </ListItem>
                ))}
              </List>
            )}

            <Divider sx={{ my: 3 }} />

            {/* Subfolders */}
            <Typography variant="h6" sx={{ mb: 1 }}>Subfolders</Typography>

            {data.children.length === 0 ? (
              <Typography sx={{ opacity: 0.6 }}>No subfolders inside.</Typography>
            ) : (
              <List sx={{ pl: 1 }}>
                {data.children.map((c: any) => (
                  <ListItem
                    key={c._id}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      p: 1.2,
                      background: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <FolderIcon sx={{ mr: 1, color: '#8e24aa' }} />
                    <Typography sx={{ fontWeight: 500 }}>{c.name}</Typography>
                  </ListItem>
                ))}
              </List>
            )}
          </>
        )}

        {/* File view */}
        {data.resourceType === 'file' && (
          <>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              <InsertDriveFileIcon sx={{ mr: 1, color: '#0288d1' }} />
              {data.file.name}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <a
                href={data.file.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '10px 16px',
                  background: '#1976d2',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 500
                }}
              >
                Open File
              </a>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
}

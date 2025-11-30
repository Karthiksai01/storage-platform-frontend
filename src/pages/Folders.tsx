import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import api from '../services/api';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import FolderCard from '../components/FolderCard';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ConfirmDialog from '../components/ConfirmDialog';
import { useNavigate } from 'react-router-dom';

export default function Folders() {
  const [folders, setFolders] = useState<any[]>([]);
  const [newName, setNewName] = useState('');
  const [delId, setDelId] = useState<string | null>(null);
  const navigate = useNavigate();

  const load = async () => {
    const resp = await api.get('/folders');
    setFolders(resp.data.data);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!newName) return;
    await api.post('/folders', { name: newName });
    setNewName('');
    load();
  };

  const openFolder = (id: string) => navigate(`/folders/${id}`);
  const renameFolder = async (id: string) => {
    const name = prompt('New name');
    if (!name) return;
    await api.put(`/folders/${id}`, { name });
    load();
  };
  const confirmDelete = async () => {
    if (!delId) return;
    await api.delete(`/folders/${delId}`);
    setDelId(null);
    load();
  };

  return (
    <>
      <Header />
      <Container sx={{ mt: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={8}><TextField fullWidth value={newName} onChange={e=>setNewName(e.target.value)} placeholder="New folder name" /></Grid>
          <Grid item xs={4}><Button variant="contained" onClick={create}>Create Folder</Button></Grid>
        </Grid>
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {folders.map(f => (
            <Grid key={f._id} item xs={12} sm={6} md={4}>
              <FolderCard folder={f} onOpen={openFolder} onRename={renameFolder} onDelete={(id)=>setDelId(id)} />
            </Grid>
          ))}
        </Grid>
        <ConfirmDialog open={!!delId} onClose={()=>setDelId(null)} onConfirm={confirmDelete} />
      </Container>
    </>
  );
}

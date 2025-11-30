import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import api from '../services/api';
import Container from '@mui/material/Container';
import { useParams, useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import FolderCard from '../components/FolderCard';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ShareDialog from '../components/ShareDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import FolderIcon from '@mui/icons-material/Folder';

export default function FolderView() {
    const { id } = useParams();
    const [data, setData] = useState<any>(null);
    const [folderName, setFolderName] = useState('');
    const [newChildName, setNewChildName] = useState('');
    const [newFileName, setNewFileName] = useState('');
    const [newFileUrl, setNewFileUrl] = useState('');
    const [shareOpen, setShareOpen] = useState(false);
    const [delId, setDelId] = useState<string | null>(null);
    const navigate = useNavigate();

    const load = async () => {
        if (!id) return;
        const resp = await api.get(`/folders/${id}`);
        setData(resp.data.data);
        setFolderName(resp.data.data.folder.name);
    };

    useEffect(() => { load(); }, [id]);

    const createChild = async () => {
        await api.post('/folders', { name: newChildName, parent: id });
        setNewChildName('');
        load();
    };

    const addFile = async () => {
        await api.post('/files', { name: newFileName, url: newFileUrl, folder: id });
        setNewFileName(''); setNewFileUrl('');
        load();
    };

    const renameFolder = async () => {
        await api.put(`/folders/${id}`, { name: folderName });
        load();
    };

    const deleteItem = async () => {
        if (!delId) return;
        try {
            await api.delete(`/files/${delId}`);
        } catch {
            await api.delete(`/folders/${delId}`);
        }
        setDelId(null);
        load();
    };

    return (
        <div style={{ background: '#1E1E2E', minHeight: '100vh', paddingBottom: '50px' }}>
            <Header />

            <Container sx={{ mt: 4 }}>
                {/* BACK BUTTON */}
                <Button
                    onClick={() => navigate(-1)}
                    sx={{
                        color: "#E0E0E0",
                        borderColor: "#6C63FF",
                        mb: 2,
                        ":hover": { borderColor: "#837AFF" }
                    }}
                    variant="outlined"
                >
                    Back
                </Button>

                {/* Folder Title Section */}
                <Paper
                    elevation={4}
                    sx={{
                        background: "#2A2A3D",
                        padding: 3,
                        borderRadius: 3,
                        color: "#E0E0E0",
                        border: "1px solid #3B3B52",
                        mb: 4
                    }}
                >
                    <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <FolderIcon sx={{ mr: 1, color: "#6C63FF" }} />
                        Folder:
                    </Typography>

                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <TextField
                            value={folderName}
                            onChange={(e) => setFolderName(e.target.value)}
                            size="small"
                            sx={{
                                input: { color: "#E0E0E0" },
                                width: '280px',
                                bgcolor: "#323248",
                                borderRadius: 2,
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={renameFolder}
                            sx={{ bgcolor: "#6C63FF", ":hover": { bgcolor: "#837AFF" } }}
                        >
                            Save
                        </Button>
                        <Button
                            variant="outlined"
                            sx={{ borderColor: "#6C63FF", color: "#6C63FF" }}
                            onClick={() => setShareOpen(true)}
                        >
                            Share
                        </Button>
                    </div>
                </Paper>

                <Grid container spacing={4}>
                    {/* Child Folders */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="h6" sx={{ mb: 2, color: "#E0E0E0" }}>
                            Child Folders
                        </Typography>

                        <Grid container spacing={2}>
                            {data?.children?.map((c: any) => (
                                <Grid key={c._id} item xs={12} sm={6}>
                                    <FolderCard
                                        folder={c}
                                        onOpen={(fid) => navigate(`/folders/${fid}`)}
                                        onRename={async (fid) => {
                                            const name = prompt('Rename folder:', c.name);
                                            if (name) await api.put(`/folders/${fid}`, { name });
                                            load();
                                        }}
                                        onDelete={(fid) => setDelId(fid)}
                                    />
                                </Grid>
                            ))}
                        </Grid>

                        {/* Create subfolder */}
                        <TextField
                            fullWidth
                            placeholder="New subfolder name"
                            value={newChildName}
                            sx={{
                                mt: 2,
                                input: { color: "#E0E0E0" },
                                bgcolor: "#323248",
                                borderRadius: 2,
                            }}
                            onChange={(e) => setNewChildName(e.target.value)}
                        />
                        <Button
                            sx={{ mt: 1, bgcolor: "#6C63FF", ":hover": { bgcolor: "#837AFF" } }}
                            variant="contained"
                            onClick={createChild}
                        >
                            Create subfolder
                        </Button>
                    </Grid>

                    {/* Files Section */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="h6" sx={{ mb: 2, color: "#E0E0E0" }}>
                            Files
                        </Typography>

                        <List>
                            {data?.files?.map((f: any) => (
                                <ListItem
                                    key={f._id}
                                    sx={{
                                        borderRadius: 2,
                                        background: "#2A2A3D",
                                        mb: 1,
                                        p: 2,
                                        border: "1px solid #3B3B52",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                        "&:hover": { background: "#323248" }
                                    }}
                                >
                                    {/* LEFT SIDE (ICON + NAME) */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px",
                                            flexGrow: 1,            
                                            minWidth: 0             
                                        }}
                                    >
                                        <InsertDriveFileIcon sx={{ color: "#6C63FF" }} />

                                        <a
                                            href={f.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            style={{
                                                color: "#A8A8C3",
                                                textDecoration: "none",
                                                whiteSpace: "nowrap",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                maxWidth: "100%"      // <-- APPLY TEXT ELLIPSIS
                                            }}
                                        >
                                            {f.name}
                                        </a>
                                    </div>

                                    {/* RIGHT SIDE (BUTTONS) */}
                                    <div style={{ display: "flex", gap: "8px" }}>
                                        <Button
                                            sx={{ color: "#6C63FF" }}
                                            onClick={() => {
                                                const name = prompt("Rename File:", f.name);
                                                if (name) api.put(`/files/${f._id}`, { name }).then(load);
                                            }}
                                        >
                                            Rename
                                        </Button>

                                        <Button color="error" onClick={() => setDelId(f._id)}>
                                            Delete
                                        </Button>

                                        <Button sx={{ color: "#6C63FF" }} onClick={() => setShareOpen(true)}>
                                            Share
                                        </Button>
                                    </div>
                                </ListItem>


                            ))}
                        </List>

                        {/* Add File */}
                        <TextField
                            fullWidth
                            placeholder="File name"
                            value={newFileName}
                            sx={{
                                mt: 2,
                                input: { color: "#E0E0E0" },
                                bgcolor: "#323248",
                                borderRadius: 2,
                            }}
                            onChange={(e) => setNewFileName(e.target.value)}
                        />

                        <TextField
                            fullWidth
                            placeholder="File URL"
                            value={newFileUrl}
                            sx={{
                                mt: 2,
                                input: { color: "#E0E0E0" },
                                bgcolor: "#323248",
                                borderRadius: 2,
                            }}
                            onChange={(e) => setNewFileUrl(e.target.value)}
                        />

                        <Button
                            sx={{ mt: 2, bgcolor: "#6C63FF", ":hover": { bgcolor: "#837AFF" } }}
                            variant="contained"
                            onClick={addFile}
                        >
                            Add file (metadata)
                        </Button>
                    </Grid>
                </Grid>

                <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} resourceType="folder" resourceId={id!} />
                <ConfirmDialog open={!!delId} onClose={() => setDelId(null)} onConfirm={deleteItem} />
            </Container>
        </div>
    );
}

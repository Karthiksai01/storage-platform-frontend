import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import api from '../services/api';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import FolderIcon from '@mui/icons-material/Folder';

export default function Dashboard() {
  const [foldersCount, setFoldersCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const resp = await api.get('/folders');
        setFoldersCount(resp.data.data.length);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div style={{ background: '#1E1E2E', minHeight: '100vh', paddingBottom: '50px' }}>
      <Header />

      <Container sx={{ mt: 5 }}>
        <Typography
          variant="h4"
          sx={{
            color: '#E0E0E0',
            fontWeight: 700,
            mb: 4,
          }}
        >
          Dashboard
        </Typography>

        <Grid container spacing={4}>
          {/* Root Folder Card */}
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                background: 'linear-gradient(145deg, #2A2A3D, #242437)',
                borderRadius: 4,
                paddingTop: 1,
                color: '#E0E0E0',
                border: '1px solid #3B3B52',
                boxShadow: '0px 10px 30px rgba(0,0,0,0.3)',
                transition: '0.25s ease',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0px 15px 45px rgba(0,0,0,0.45)',
                },
              }}
              onClick={() => navigate('/folders')}
            >
              <CardContent>
                <FolderIcon sx={{ fontSize: 40, color: '#6C63FF', mb: 2 }} />

                <Typography variant="h6" sx={{ opacity: 0.8 }}>
                  Root Folders
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    color: '#FFFFFF',
                    fontWeight: 600,
                    mt: 1,
                    mb: 2,
                    letterSpacing: 1,
                  }}
                >
                  {foldersCount}
                </Typography>

                <Button
                  variant="outlined"
                  sx={{
                    borderColor: '#6C63FF',
                    color: '#6C63FF',
                    textTransform: 'none',
                    ':hover': {
                      borderColor: '#837AFF',
                      color: '#837AFF',
                    },
                  }}
                >
                  View All
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Future Stats Example (Optional) */}
          {/* 
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ ...sameStyles }}>
              <CardContent>
                ...
              </CardContent>
            </Card>
          </Grid>
          */}
        </Grid>
      </Container>
    </div>
  );
}

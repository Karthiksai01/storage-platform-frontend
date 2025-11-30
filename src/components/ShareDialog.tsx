import React, { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import api from '../services/api';

type Props = {
  open: boolean;
  onClose: () => void;
  resourceType: 'file' | 'folder';
  resourceId: string;
};

export default function ShareDialog({ open, onClose, resourceType, resourceId }: Props) {
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createShare = async () => {
    try {
      setLoading(true);
      const resp = await api.post('/shares', { resourceType, resourceId });
      setShareUrl(resp.data.data.url);
    } catch (err) {
      alert('Failed to create share');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl);
      alert('Link copied to clipboard!');
    }
  };

  // Reset share URL when dialog closes
  useEffect(() => {
    if (!open) setShareUrl(null);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Share {resourceType === 'folder' ? 'Folder' : 'File'}</DialogTitle>

      <DialogContent>
        {!shareUrl ? (
          <div style={{ padding: '10px 0' }}>
            Click "Create" to generate a public share URL.
          </div>
        ) : (
          <TextField
            fullWidth
            value={shareUrl}
            onFocus={(e) => e.target.select()}
            InputProps={{ readOnly: true }}
            label="Share URL"
            variant="outlined"
            margin="normal"
          />
        )}
      </DialogContent>

      <DialogActions>
        {!shareUrl && (
          <Button variant="contained" onClick={createShare} disabled={loading}>
            {loading ? 'Creating...' : 'Create'}
          </Button>
        )}

        {shareUrl && (
          <Button variant="outlined" onClick={copyLink}>
            Copy Link
          </Button>
        )}

        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

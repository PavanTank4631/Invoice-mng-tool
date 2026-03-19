import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="60vh" gap={2}>
      <Typography variant="h1" fontWeight={800} sx={{ fontSize: '6rem', color: '#e5e7eb', letterSpacing: '-0.05em' }}>
        404
      </Typography>
      <Typography variant="h5" fontWeight={700} color="#1a1a2e">
        Page not found
      </Typography>
      <Typography variant="body2" color="text.secondary">
        The page you&apos;re looking for doesn&apos;t exist.
      </Typography>
      <Button
        variant="contained"
        onClick={() => navigate('/')}
        sx={{ mt: 1, backgroundColor: '#1a1a2e', '&:hover': { backgroundColor: '#16213e' } }}
      >
        Back to Dashboard
      </Button>
    </Box>
  );
};

export default NotFoundPage;

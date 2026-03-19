import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import { useAppSelector } from '../hooks/useRedux';

const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/invoices');
  }, [isAuthenticated, navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        backgroundColor: '#f5f5f7',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left decorative panel */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          width: '45%',
          backgroundColor: '#1a1a2e',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          px: 8,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            backgroundColor: 'rgba(233,69,96,0.12)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -80,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: '50%',
            backgroundColor: 'rgba(233,69,96,0.08)',
          }}
        />

        <Box position="relative" zIndex={1}>
          <Box display="flex" alignItems="center" gap={1.5} mb={5}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 2.5,
                backgroundColor: '#e94560',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ReceiptLongIcon sx={{ color: '#fff', fontSize: 24 }} />
            </Box>
            <Typography variant="h5" fontWeight={800} sx={{ color: '#fff', letterSpacing: '-0.03em' }}>
              InvoiceHub
            </Typography>
          </Box>

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15, mb: 2 }}
          >
            Manage your invoices with confidence.
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
            Role-based access control, real-time updates, and a clean interface built for finance
            teams.
          </Typography>

          {/* Feature list */}
          <Box mt={5} display="flex" flexDirection="column" gap={2}>
            {[
              'Role-based permissions (Admin, Accountant, Viewer)',
              'Full CRUD invoice management',
              'Status tracking: Draft → Sent → Paid',
            ].map((feature) => (
              <Box key={feature} display="flex" alignItems="center" gap={1.5}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#e94560',
                    flexShrink: 0,
                  }}
                />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                  {feature}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Right form panel */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 4 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            maxWidth: 420,
            p: { xs: 3, sm: 4 },
            border: '1px solid #e5e7eb',
            borderRadius: 3,
          }}
        >
          {/* Mobile logo */}
          <Box display={{ xs: 'flex', md: 'none' }} alignItems="center" gap={1.5} mb={3}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: '#1a1a2e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ReceiptLongIcon sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" fontWeight={800} letterSpacing="-0.02em">
              InvoiceHub
            </Typography>
          </Box>

          <Typography variant="h5" fontWeight={800} letterSpacing="-0.02em" mb={0.75}>
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3.5}>
            {mode === 'login'
              ? 'Sign in to access your invoice dashboard.'
              : 'Get started with InvoiceHub today.'}
          </Typography>

          <AuthForm mode={mode} onToggleMode={() => setMode(mode === 'login' ? 'signup' : 'login')} />
        </Paper>
      </Box>
    </Box>
  );
};

export default AuthPage;

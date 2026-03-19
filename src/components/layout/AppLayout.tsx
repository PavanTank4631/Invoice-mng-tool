import React, { useState } from 'react';
import { Box, AppBar, Toolbar, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

const DRAWER_WIDTH = 260;

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/invoices': 'Invoices',
};

const AppLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'InvoiceHub';

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f5f7' }}>
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {isMobile && (
          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              backgroundColor: '#fff',
              borderBottom: '1px solid #e5e7eb',
              color: '#1a1a2e',
            }}
          >
            <Toolbar>
              <IconButton
                edge="start"
                onClick={() => setMobileOpen(true)}
                sx={{ mr: 1, color: '#1a1a2e' }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" fontWeight={700} letterSpacing="-0.02em">
                {pageTitle}
              </Typography>
            </Toolbar>
          </AppBar>
        )}

        <Box sx={{ flexGrow: 1, p: { xs: 2, sm: 3, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;

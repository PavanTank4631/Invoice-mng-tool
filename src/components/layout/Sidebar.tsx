import React from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Divider,
  Chip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks/useRedux';
import { logout } from '../../store/authSlice';

const DRAWER_WIDTH = 260;

const ROLE_COLORS: Record<string, string> = {
  Admin: '#e94560',
  Accountant: '#3b82f6',
  Viewer: '#10b981',
};

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector((state) => state.auth.user);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', icon: <DashboardIcon fontSize="small" />, path: '/' },
    { label: 'Invoices', icon: <ReceiptLongIcon fontSize="small" />, path: '/invoices' },
  ];

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#1a1a2e',
        color: '#fff',
      }}
    >
      {/* Logo */}
      <Box px={3} py={3} display="flex" alignItems="center" gap={1.5}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            backgroundColor: '#e94560',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ReceiptLongIcon sx={{ color: '#fff', fontSize: 20 }} />
        </Box>
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ color: '#fff', letterSpacing: '-0.02em', lineHeight: 1 }}
        >
          InvoiceHub
        </Typography>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mx: 2 }} />

      {/* Nav */}
      <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) onClose();
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  py: 1.2,
                  backgroundColor: active ? 'rgba(233,69,96,0.15)' : 'transparent',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.06)' },
                  transition: 'background-color 0.15s ease',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: active ? '#e94560' : 'rgba(255,255,255,0.5)',
                    minWidth: 36,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 400,
                    color: active ? '#fff' : 'rgba(255,255,255,0.6)',
                  }}
                />
                {active && (
                  <Box
                    sx={{
                      width: 4,
                      height: 24,
                      borderRadius: 2,
                      backgroundColor: '#e94560',
                      position: 'absolute',
                      right: 8,
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mx: 2 }} />

      {/* User section */}
      <Box px={2} py={2.5}>
        <Box
          sx={{
            borderRadius: 2,
            backgroundColor: 'rgba(255,255,255,0.05)',
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            mb: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              backgroundColor: '#e94560',
              fontSize: '0.875rem',
              fontWeight: 700,
            }}
          >
            {user?.email?.[0]?.toUpperCase()}
          </Avatar>
          <Box overflow="hidden" flex={1}>
            <Typography
              variant="body2"
              fontWeight={600}
              color="#fff"
              noWrap
              sx={{ fontSize: '0.8rem' }}
            >
              {user?.email}
            </Typography>
            <Chip
              label={user?.role}
              size="small"
              sx={{
                mt: 0.3,
                height: 18,
                fontSize: '0.65rem',
                fontWeight: 700,
                backgroundColor: user?.role ? ROLE_COLORS[user.role] : '#e94560',
                color: '#fff',
              }}
            />
          </Box>
        </Box>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            px: 2,
            py: 1,
            '&:hover': { backgroundColor: 'rgba(233,69,96,0.15)' },
          }}
        >
          <ListItemIcon sx={{ color: 'rgba(255,255,255,0.5)', minWidth: 32 }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.6)',
              fontWeight: 500,
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop permanent drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;

import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Link,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  InputAdornment,
  IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../../hooks/useRedux';
import { loginThunk, signupThunk, clearError } from '../../store/authSlice';
import type { UserRole } from '../../types';

interface AuthFormProps {
  mode: 'login' | 'signup';
  onToggleMode: () => void;
}

interface FormValues {
  email: string;
  password: string;
  role?: UserRole;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onToggleMode }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { email: '', password: '', role: 'Viewer' },
  });

  const onSubmit = (values: FormValues) => {
    setApiError(null);
    setIsSubmitting(true);

    const thunk =
      mode === 'login'
        ? loginThunk({ email: values.email, password: values.password })
        : signupThunk({ email: values.email, password: values.password, role: values.role });

    dispatch(thunk)
      .unwrap()
      .then(() => {
        navigate('/invoices', { replace: true });
      })
      .catch((err: unknown) => {
        const message =
          typeof err === 'string'
            ? err
            : (err as { message?: string })?.message ?? 'Something went wrong. Please try again.';
        setApiError(message);
        setIsSubmitting(false);
      });
  };

  const handleToggleMode = () => {
    setApiError(null);
    dispatch(clearError());
    onToggleMode();
  };

  const isLogin = mode === 'login';

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box display="flex" flexDirection="column" gap={2.5}>
        {apiError && (
          <Alert
            severity="error"
            onClose={() => setApiError(null)}
            sx={{ borderRadius: 2 }}
          >
            {apiError}
          </Alert>
        )}

        <Controller
          name="email"
          control={control}
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address',
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email address"
              type="email"
              fullWidth
              error={!!errors.email}
              helperText={errors.email?.message}
              autoComplete="email"
              autoFocus
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          rules={{
            required: 'Password is required',
            minLength: { value: 8, message: 'Password must be at least 8 characters' },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Password"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              error={!!errors.password}
              helperText={errors.password?.message}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? (
                        <VisibilityOffIcon fontSize="small" />
                      ) : (
                        <VisibilityIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          )}
        />

        {!isLogin && (
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.role}>
                <InputLabel>Role</InputLabel>
                <Select {...field} label="Role">
                  <MenuItem value="Viewer">Viewer</MenuItem>
                  <MenuItem value="Accountant">Accountant</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                </Select>
                {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
              </FormControl>
            )}
          />
        )}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isSubmitting}
          sx={{
            py: 1.5,
            mt: 0.5,
            backgroundColor: '#1a1a2e',
            '&:hover': { backgroundColor: '#16213e' },
            fontSize: '0.95rem',
          }}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {isSubmitting ? 'Please wait…' : isLogin ? 'Sign in' : 'Create account'}
        </Button>

        <Typography variant="body2" textAlign="center" color="text.secondary">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link
            component="button"
            type="button"
            onClick={handleToggleMode}
            fontWeight={600}
            underline="hover"
            sx={{ color: '#e94560' }}
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default AuthForm;

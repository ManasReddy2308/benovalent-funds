import React from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminLoginSchema } from "../../schemas/adminLogin.schema";
import type { AdminLoginForm } from "../../schemas/adminLogin.schema";
import { useAuthStore } from "../../store/auth.store";
import { useNavigate } from "react-router-dom";

const ADMIN_EMAIL = "admins@gmail.com";

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginForm>({
    resolver: zodResolver(adminLoginSchema),
  });

  const onSubmit = (data: AdminLoginForm) => {
    if (data.email === ADMIN_EMAIL) {
      login("ADMIN");
      navigate("/dashboard/admin");
    } else {
      login("STAFF");
      navigate("/dashboard/staff");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: 420,
          p: 4,
          borderRadius: 3,
          animation: "fadeIn 0.6s ease",
        }}
      >
        <Typography variant="h5" fontWeight={700} mb={1}>
          Admin / Staff Login
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          Cloud IT Solutions – Control Panel
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 3,
              py: 1.2,
              fontWeight: 600,
              background: "linear-gradient(90deg,#203a43,#2c5364)",
              "&:hover": {
                background: "linear-gradient(90deg,#2c5364,#203a43)",
              },
            }}
            variant="contained"
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default AdminLogin;

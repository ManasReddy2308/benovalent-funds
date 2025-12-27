import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/login.schema";
import type { LoginFormData } from "../../schemas/login.schema";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [popupError, setPopupError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
  console.log("LOGIN DATA:", data);

  // TEMPORARY: always go to user home
  navigate("/user/home");
};


  const onError = () => {
    const firstError = Object.values(errors)[0];
    setPopupError(
      (firstError?.message as string) ||
        "Please enter valid login details"
    );
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>
      {/* HOME BUTTON */}
      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 10,
          backgroundColor: "#fff",
          boxShadow: 2,
        }}
      >
        <HomeIcon />
      </IconButton>

      {/* LEFT PANEL */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          color: "#fff",
          p: 6,
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          Welcome Back <br />
          We’ve Got You Covered
        </Typography>
      </Box>

      {/* LOGIN FORM */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center" }}>
        <Container maxWidth="sm">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Paper
              sx={{
                p: 4,
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
              }}
            >
              <Typography variant="h5" fontWeight={700} mb={3}>
                Login
              </Typography>

              <form onSubmit={handleSubmit(onSubmit, onError)}>
                {/* PERSONAL ID */}
                <TextField
                  fullWidth
                  label="Personal ID"
                  margin="normal"
                  {...register("personalId")}
                  onInput={(e) => {
                    const i = e.target as HTMLInputElement;
                    i.value = i.value.replace(/\D/g, "").slice(0, 6);
                  }}
                  error={!!errors.personalId}
                  helperText={errors.personalId?.message}
                />

                {/* PASSWORD */}
                <TextField
                  fullWidth
                  type="password"
                  label="Password"
                  margin="normal"
                  {...register("password")}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mt: 3 }}
                >
                  Login
                </Button>
              </form>
            </Paper>
          </motion.div>
        </Container>
      </Box>

      {/* POPUP ERROR */}
      <Snackbar
        open={!!popupError}
        autoHideDuration={4000}
        onClose={() => setPopupError(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" onClose={() => setPopupError(null)}>
          {popupError}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Login;

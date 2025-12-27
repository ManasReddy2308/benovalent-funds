import React from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
} from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";

const AddStaff: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Staff added successfully (Pending approval)");
  };

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Add Staff
      </Typography>

      <Paper sx={{ p: 4, maxWidth: 700 }}>
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 3,
            }}
          >
            <TextField label="Full Name" fullWidth required />
            <TextField label="Email" type="email" fullWidth required />
            <TextField
              label="Mobile Number"
              fullWidth
              inputProps={{ maxLength: 10 }}
              required
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              required
              helperText="Minimum 8 characters"
            />
          </Box>

          <Box mt={4}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                px: 4,
                py: 1.2,
                background:
                  "linear-gradient(90deg,#203a43,#2c5364)",
              }}
            >
              Create Staff
            </Button>
          </Box>
        </form>
      </Paper>
    </AdminLayout>
  );
};

export default AddStaff;

import React from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import GroupIcon from "@mui/icons-material/Group";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ReceiptIcon from "@mui/icons-material/Receipt";
import AdminLayout from "../../components/layout/AdminLayout";
import { useNavigate } from "react-router-dom";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <AdminLayout>
      {/* HEADER */}
      <Typography variant="h4" fontWeight={700} mb={1}>
        Admin Dashboard
      </Typography>
      <Typography color="text.secondary" mb={4}>
        Cloud IT Solutions – Personal Benevolent Fund
      </Typography>

      {/* STATS CARDS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: "1fr 1fr 1fr",
          },
          gap: 3,
          mb: 4,
        }}
      >
        <StatCard title="Total Users" value="128" icon={<PeopleIcon />} />
        <StatCard title="Active Users" value="112" icon={<PersonAddIcon />} />
        <StatCard title="Pending Requests" value="9" icon={<AssignmentIcon />} />
        <StatCard title="Staff Members" value="6" icon={<GroupIcon />} />
        <StatCard title="Total Transactions" value="342" icon={<ReceiptIcon />} />
        <StatCard title="Amount Collected" value="₹ 18,40,000" icon={<ReceiptIcon />} />
      </Box>

      {/* QUICK ACTIONS */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} mb={2}>
          Quick Actions
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr",
            },
            gap: 2,
          }}
        >
          <Button variant="outlined" onClick={() => navigate("/users")}>
            Manage Users
          </Button>

          <Button variant="outlined" onClick={() => navigate("/users/add")}>
            Add New User
          </Button>

          <Button variant="outlined" onClick={() => navigate("/staff")}>
            Manage Staff
          </Button>

          <Button variant="outlined" onClick={() => navigate("/requests")}>
            Profile Requests
          </Button>

          <Button variant="outlined" onClick={() => navigate("/requests/nominee")}>
            Nominee Requests
          </Button>

          <Button variant="outlined" onClick={() => navigate("/transactions")}>
            View Transactions
          </Button>
        </Box>
      </Paper>
    </AdminLayout>
  );
};

export default AdminDashboard;

/* ---------------- STAT CARD ---------------- */

const StatCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) => (
  <Paper
    sx={{
      p: 3,
      display: "flex",
      alignItems: "center",
      gap: 2,
    }}
  >
    <Box
      sx={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        backgroundColor: "#e3f2fd",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1976d2",
      }}
    >
      {icon}
    </Box>

    <Box>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
      <Typography variant="h6" fontWeight={700}>
        {value}
      </Typography>
    </Box>
  </Paper>
);

import React from "react";
import { Box, Container, Typography, Paper } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SecurityIcon from "@mui/icons-material/Security";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";
import Navbar from "../../components/landing/Navbar";
import Footer from "../../components/landing/Footer";

const PfsFinancial: React.FC = () => {
  return (
    <>
      <Navbar />

      {/* Header */}
      <Box
        sx={{
          pt: 16,
          pb: 6,
          textAlign: "center",
          background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          color: "#fff",
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          Personal Financial Support (PFS)
        </Typography>
        <Typography sx={{ opacity: 0.9, mt: 1 }}>
          Financial stability, transparency & long-term security
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ backgroundColor: "#eef2f5", py: 6 }}>
        <Container maxWidth="lg">
          {/* Intro */}
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography fontWeight={700} gutterBottom>
              What is PFS Financial?
            </Typography>
            <Typography color="text.secondary">
              Personal Financial Support helps individuals and families manage
              emergencies, essential needs, and long-term planning through a
              transparent and community-driven benevolent system.
            </Typography>
          </Paper>

          {/* Features */}
          <Paper sx={{ p: 4, mb: 4 }}>
            <Typography fontWeight={700} gutterBottom>
              Why PFS Financial Matters
            </Typography>

            <Box
              sx={{
                mt: 3,
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                  md: "1fr 1fr 1fr 1fr",
                },
                gap: 3,
              }}
            >
              <Feature
                icon={<AccountBalanceWalletIcon fontSize="inherit" />}
                title="Emergency Relief"
              />
              <Feature
                icon={<SecurityIcon fontSize="inherit" />}
                title="Secure & Transparent"
              />
              <Feature
                icon={<TrendingUpIcon fontSize="inherit" />}
                title="Financial Planning"
              />
              <Feature
                icon={<GroupsIcon fontSize="inherit" />}
                title="Community Support"
              />
            </Box>
          </Paper>

          {/* Eligibility */}
          <Paper sx={{ p: 4 }}>
            <Typography fontWeight={700} gutterBottom>
              Who Can Apply?
            </Typography>
            <Typography color="text.secondary">
              Any registered member of Cloud IT Solutions & Personal Benevolent
              Fund can apply. Each request is reviewed responsibly to ensure
              fairness and transparency.
            </Typography>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </>
  );
};

const Feature = ({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) => (
  <Paper
    sx={{
      p: 3,
      minHeight: 170,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      transition: "all 0.35s ease",
      "&:hover": {
        transform: "translateY(-8px)",
        boxShadow: "0 18px 45px rgba(15,32,39,0.25)",
        background:
          "linear-gradient(135deg, rgba(15,32,39,0.04), rgba(32,58,67,0.06))",
      },
    }}
  >
    <Box sx={{ fontSize: 42, color: "#203a43", mb: 1.5 }}>
      {icon}
    </Box>
    <Typography fontWeight={600}>{title}</Typography>
  </Paper>
);

export default PfsFinancial;

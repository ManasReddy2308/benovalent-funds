import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
} from "@mui/material";
import UserNavbar from "../../components/user/UserNavbar";

const plans = [
  {
    id: "PFS_FIN",
    name: "PFS – Personal Financial Support",
    description:
      "Financial coverage for emergencies, life goals, and secure future planning.",
    monthly: 500,
    yearly: 5500,
  },
  {
    id: "PFS_FUN",
    name: "PFS – Personal Funeral Support",
    description:
      "Ensures dignified funeral support and financial assistance for family.",
    monthly: 300,
    yearly: 3200,
  },
];

const UserPremiums: React.FC = () => {
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const activatePlan = (planId: string) => {
    setActivePlan(planId);
    setMessage("Plan activated successfully");
  };

  const payPremium = () => {
    setMessage("Premium payment successful");
  };

  return (
    <>
      <UserNavbar />

      <Box
        sx={{
          ml: { md: "260px" },
          px: { xs: 3, md: 4 },
          pt: { xs: 10, md: 4 },
          pb: 4,
          minHeight: "100vh",
          backgroundColor: "#f5f7fa",
        }}
      >
        <Typography variant="h4" fontWeight={700} mb={3}>
          Premium Plans
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 3,
          }}
        >
          {plans.map((plan) => {
            const isActive = activePlan === plan.id;

            return (
              <Paper key={plan.id} sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Typography variant="h6" fontWeight={600}>
                    {plan.name}
                  </Typography>

                  {isActive && (
                    <Chip label="Active" color="success" size="small" />
                  )}
                </Box>

                <Typography color="text.secondary" mb={2}>
                  {plan.description}
                </Typography>

                <Typography>
                  <strong>₹ {plan.monthly}</strong> / month
                </Typography>
                <Typography color="text.secondary" mb={2}>
                  ₹ {plan.yearly} / year
                </Typography>

                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                  {!isActive && (
                    <Button
                      variant="outlined"
                      onClick={() => activatePlan(plan.id)}
                    >
                      Activate Plan
                    </Button>
                  )}

                  {isActive && (
                    <Button variant="contained" onClick={payPremium}>
                      Pay Premium
                    </Button>
                  )}
                </Box>
              </Paper>
            );
          })}
        </Box>

        {/* STATUS MESSAGE */}
        {message && (
          <Paper sx={{ p: 2, mt: 4 }}>
            <Typography color="success.main">{message}</Typography>
          </Paper>
        )}
      </Box>
    </>
  );
};

export default UserPremiums;

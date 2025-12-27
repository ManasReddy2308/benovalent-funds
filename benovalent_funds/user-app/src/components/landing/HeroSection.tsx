import React from "react";
import { Box, Typography, Button, Container, Fade, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        color: "#ffffff",
      }}
    >
      <Container>
        <Fade in timeout={1200}>
          <Stack spacing={3} maxWidth={720}>
            <Typography
              variant="overline"
              sx={{ letterSpacing: 2, color: "#90caf9" }}
            >
              WELCOME TO CLOUD IT SOLUTIONS BENOVALENT FUNDS
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                lineHeight: 1.2,
              }}
            >
              Personal Benevolent Fund <br />
              Built for Security, Support & Trust
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#e0e0e0",
                fontSize: "1.05rem",
              }}
            >
              We provide structured financial and benevolent support systems
              designed to protect individuals and families during life’s
              planned and unplanned moments — with transparency, dignity,
              and long-term trust.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/register")}
                sx={{
                  backgroundColor: "#90caf9",
                  color: "#0f2027",
                  fontWeight: 600,
                  px: 4,
                  "&:hover": {
                    backgroundColor: "#64b5f6",
                  },
                }}
              >
                Get Started
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                sx={{
                  borderColor: "#90caf9",
                  color: "#90caf9",
                  fontWeight: 600,
                  px: 4,
                  "&:hover": {
                    borderColor: "#64b5f6",
                    color: "#64b5f6",
                  },
                }}
              >
                View Services
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Container>
    </Box>
  );
};

export default HeroSection;

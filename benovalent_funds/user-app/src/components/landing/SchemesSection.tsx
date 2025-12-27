import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const SchemesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box id="services" sx={{ py: 10, backgroundColor: "#f5f7fa" }}>
      <Container>
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={700}
          mb={5}
        >
          Our Services
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 4,
          }}
        >
          {/* PFS 1 */}
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Personal Financial Support (PFS)
              </Typography>
              <Typography sx={{ mt: 2, color: "text.secondary" }}>
                Financial coverage for emergencies, life planning, and essential
                future goals with structured and secure support.
              </Typography>
              <Button
                sx={{ mt: 3 }}
                variant="contained"
                onClick={() => navigate("/schemes/pfs-financial")}
              >
                Know More
              </Button>
            </CardContent>
          </Card>

          {/* PFS 2 */}
          <Card sx={{ p: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                Personal Funeral Support (PFS)
              </Typography>
              <Typography sx={{ mt: 2, color: "text.secondary" }}>
                A dignified farewell shouldn’t be a burden. We ensure families
                receive support during difficult times.
              </Typography>
              <Button
                sx={{ mt: 3 }}
                variant="contained"
                onClick={() => navigate("/schemes/pfs-funeral")}
              >
                Know More
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
};

export default SchemesSection;

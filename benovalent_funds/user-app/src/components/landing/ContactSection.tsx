import React from "react";
import { Box, Container, Typography, Paper } from "@mui/material";

const ContactSection: React.FC = () => {
  return (
    <Box id="contact" sx={{ py: 8, backgroundColor: "#0f2027" }}>
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            textAlign: "center",
            backgroundColor: "#ffffff",
          }}
        >
          <Typography variant="h5" fontWeight={700} mb={2}>
            Contact Us
          </Typography>
          <Typography>📞 +91 98765 43210</Typography>
          <Typography>✉️ support@clouditbenevolent.in</Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default ContactSection;

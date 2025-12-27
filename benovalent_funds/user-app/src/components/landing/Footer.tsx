import { Box, Typography } from "@mui/material";

const Footer = () => (
  <Box sx={{ py: 3, textAlign: "center", backgroundColor: "#0f2027", color: "white" }}>
    <Typography variant="body2">
      © {new Date().getFullYear()} Benovalent Funds. All rights reserved.
    </Typography>
  </Box>
);

export default Footer;

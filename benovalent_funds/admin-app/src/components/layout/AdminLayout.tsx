import React, { useState } from "react";
import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AdminSidebar from "./AdminSidebar";
import StaffSidebar from "./StaffSidebar";
import { useAuthStore } from "../../store/auth.store";

const SIDEBAR_WIDTH = 260;

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const role = useAuthStore((s) => s.role);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      {role === "ADMIN" ? (
        <AdminSidebar
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
      ) : (
        <StaffSidebar
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
      )}

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          p: { xs: 2, md: 4 },
          backgroundColor: "#f5f7fa",
        }}
      >
        {/* MOBILE HAMBURGER */}
        <IconButton
          sx={{ display: { md: "none" }, mb: 2 }}
          onClick={() => setMobileOpen(true)}
        >
          <MenuIcon />
        </IconButton>

        {children}
      </Box>
    </Box>
  );
};

export default AdminLayout;

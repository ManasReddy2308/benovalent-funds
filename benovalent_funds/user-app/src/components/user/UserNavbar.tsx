import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import PaymentsIcon from "@mui/icons-material/Payments";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";

const drawerWidth = 260;

const menuItems = [
  { label: "Home", icon: <HomeIcon />, path: "/user/home" },
  { label: "Profile", icon: <PersonIcon />, path: "/user/profile" },
  { label: "Transactions", icon: <ReceiptLongIcon />, path: "/user/transactions" },
  { label: "Premiums", icon: <PaymentsIcon />, path: "/user/premiums" },
];

const UserNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(180deg,#0f2027,#203a43,#2c5364)",
        color: "#fff",
      }}
    >
      {/* BRAND */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={800}>
          Cloud IT Solutions
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.8 }}>
          Personal Benevolent Fund
        </Typography>
      </Box>

      {/* MENU */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{
              color: "#fff",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.12)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "#90caf9" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      {/* LOGOUT */}
      <List>
        <ListItemButton
          onClick={() => navigate("/login")}
          sx={{
            color: "#ffb4b4",
            "&:hover": {
              backgroundColor: "rgba(255,0,0,0.15)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "#ffb4b4" }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <>
      {/* MOBILE HAMBURGER (ONLY WHEN DRAWER CLOSED) */}
      {!mobileOpen && (
        <IconButton
          onClick={() => setMobileOpen(true)}
          sx={{
            position: "fixed",
            top: 16,
            left: 16,
            zIndex: 1300,
            display: { md: "none" },
            backgroundColor: "#203a43",
            color: "#fff",
            "&:hover": { backgroundColor: "#2c5364" },
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* DESKTOP SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "none",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>

      {/* MOBILE DRAWER */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            borderRight: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default UserNavbar;

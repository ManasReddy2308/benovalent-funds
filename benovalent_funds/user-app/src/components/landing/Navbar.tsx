import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Slide,
  useScrollTrigger,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
//import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { useNavigate } from "react-router-dom";

/* Hide navbar on scroll */
const HideOnScroll: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: "Home", path: "/", icon: <HomeIcon /> },
    { label: "Services", path: "#services", icon: <MiscellaneousServicesIcon /> },
    { label: "Contact Us", path: "#contact", icon: <ContactMailIcon /> },
    { label: "Sign Up", path: "/register", icon: <PersonAddIcon /> },
    { label: "Login", path: "/login", icon: <LoginIcon /> },
  ];

  const handleNavigate = (path: string) => {
    if (path.startsWith("#")) {
      document.getElementById(path.substring(1))?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate(path);
    }
    setOpen(false);
  };

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          sx={{
            background: "rgba(15,32,39,0.9)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
          }}
        >
          <Toolbar>
            {/* LOGO + COMPANY NAME */}
            <Box sx={{ flexGrow: 1, cursor: "pointer" }} onClick={() => navigate("/")}>
              <Typography variant="h6" fontWeight={800} letterSpacing={1}>
                <span style={{ color: "#90caf9" }}>Cloud IT</span>{" "}
                <span style={{ color: "#ffffff" }}>Solutions</span>
              </Typography>
              <Typography variant="caption" sx={{ color: "#cfd8dc" }}>
                Personal Benevolent Fund
              </Typography>
            </Box>

            {/* DESKTOP MENU */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    color: "#ffffff",
                    fontWeight: 500,
                    transition: "0.3s",
                    "&:hover": {
                      color: "#90caf9",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* MOBILE HAMBURGER */}
            <IconButton
              sx={{ display: { xs: "flex", md: "none" } }}
              color="inherit"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 300 }}>
          {/* Drawer Header */}
          <Box
            sx={{
              p: 3,
              background: "linear-gradient(135deg,#0f2027,#203a43)",
              color: "#fff",
            }}
          >
            <Typography fontWeight={800}>
              Cloud IT Solutions
            </Typography>
            <Typography variant="caption" sx={{ color: "#cfd8dc" }}>
              Personal Benevolent Fund
            </Typography>
          </Box>

          <Divider />

          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.label}
                onClick={() => handleNavigate(item.path)}
                sx={{
                  py: 1.8,
                  "&:hover": {
                    backgroundColor: "#e3f2fd",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "#203a43" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: 500 }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

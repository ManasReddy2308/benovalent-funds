import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import GroupIcon from "@mui/icons-material/Group";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ReceiptIcon from "@mui/icons-material/Receipt";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";

const SIDEBAR_WIDTH = 260;

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const AdminSidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onClose,
}) => {
  const navigate = useNavigate();

  const menu = (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        height: "100%",
        background:
          "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
        color: "#fff",
      }}
    >
      {/* HEADER */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700}>
          Cloud IT Solutions
        </Typography>
        <Typography variant="caption">
          Admin Panel
        </Typography>
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

      <List>
        {/* DASHBOARD */}
        <ListItemButton onClick={() => navigate("/dashboard/admin")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        {/* USERS */}
        <Typography sx={{ px: 3, pt: 2, fontSize: 12, opacity: 0.7 }}>
          USERS
        </Typography>

        <ListItemButton onClick={() => navigate("/users")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <PeopleIcon />
          </ListItemIcon>
          <ListItemText primary="Users List" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/users/add")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <PersonAddIcon />
          </ListItemIcon>
          <ListItemText primary="Add User" />
        </ListItemButton>

        {/* STAFF */}
        <Typography sx={{ px: 3, pt: 2, fontSize: 12, opacity: 0.7 }}>
          STAFF
        </Typography>

        <ListItemButton onClick={() => navigate("/staff")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <GroupIcon />
          </ListItemIcon>
          <ListItemText primary="Staff List" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/staff/add")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <PersonAddIcon />
          </ListItemIcon>
          <ListItemText primary="Add Staff" />
        </ListItemButton>

        {/* REQUESTS */}
        <Typography sx={{ px: 3, pt: 2, fontSize: 12, opacity: 0.7 }}>
          REQUESTS
        </Typography>

        <ListItemButton onClick={() => navigate("/requests")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary="Profile Requests" />
        </ListItemButton>

        <ListItemButton onClick={() => navigate("/requests/nominee")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary="Nominee Requests" />
        </ListItemButton>

        {/* TRANSACTIONS */}
        <Typography sx={{ px: 3, pt: 2, fontSize: 12, opacity: 0.7 }}>
          FINANCE
        </Typography>

        <ListItemButton onClick={() => navigate("/transactions")}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <ReceiptIcon />
          </ListItemIcon>
          <ListItemText primary="Transactions" />
        </ListItemButton>

        {/* LOGOUT */}
        <Divider sx={{ my: 2, bgcolor: "rgba(255,255,255,0.2)" }} />

        <ListItemButton onClick={() => navigate("/login")}>
          <ListItemIcon sx={{ color: "#ffb3b3" }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <>
      {/* DESKTOP */}
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        {menu}
      </Box>

      {/* MOBILE */}
      <Drawer
        open={mobileOpen}
        onClose={onClose}
        variant="temporary"
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH,
          },
        }}
      >
        {menu}
      </Drawer>
    </>
  );
};

export default AdminSidebar;

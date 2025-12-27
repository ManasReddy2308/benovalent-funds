import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Button,
  Divider,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import UserNavbar from "../../components/user/UserNavbar";

/* MOCK USER DATA (LATER FROM BACKEND) */
const userData = {
  salutation: "Mr",
  fullName: "Ramesh Kumar",
  relation: "Father",
  guardianName: "Suresh Kumar",
  dob: "1998-05-12",
  age: 26,
  gender: "Male",
  profession: "Engineer",
  education: "B.Tech",
  educationType: "Full Time",
  grade: "75%",
  maritalStatus: "Single",
  aadhaar: "XXXX XXXX 3456",
  personalId: "123456",
  mobile: "9876543210",
  email: "ramesh@gmail.com",
  address: "Hyderabad, Telangana",
};

const UserProfile: React.FC = () => {
  const [requests, setRequests] = useState<Record<string, boolean>>({});
  const [popup, setPopup] = useState<string | null>(null);

  /* PASSWORD STATE */
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const requestUpdate = (field: string) => {
    if (field === "personalId") return;
    setRequests((prev) => ({ ...prev, [field]: true }));
    setPopup("Request submitted – waiting for admin approval");
  };

  const updatePassword = () => {
    if (!newPassword || !confirmPassword) {
      setPopup("Please fill both password fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPopup("Passwords do not match");
      return;
    }
    setPopup("Password updated successfully");
    setNewPassword("");
    setConfirmPassword("");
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
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            My Profile
          </Typography>

          {/* PASSPORT SIZE PHOTO */}
          <Avatar
            src="/profile.jpg"
            variant="rounded"
            sx={{ width: 90, height: 120 }}
          />
        </Box>

        {/* PROFILE DETAILS */}
        <Paper sx={{ p: 4 }}>
          {Object.entries(userData).map(([key, value]) => (
            <ProfileRow
              key={key}
              label={formatLabel(key)}
              value={String(value)}
              disableRequest={key === "personalId"}
              requested={requests[key]}
              onRequest={() => requestUpdate(key)}
            />
          ))}
        </Paper>

        {/* UPDATE PASSWORD (INLINE) */}
        <Paper sx={{ p: 4, mt: 4 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>
            Update Password
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              type="password"
              label="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              fullWidth
            />
            <TextField
              type="password"
              label="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              fullWidth
            />
          </Box>

          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={updatePassword}
          >
            Update Password
          </Button>
        </Paper>
      </Box>

      {/* POPUP MESSAGE */}
      <Snackbar
        open={!!popup}
        autoHideDuration={4000}
        onClose={() => setPopup(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" onClose={() => setPopup(null)}>
          {popup}
        </Alert>
      </Snackbar>
    </>
  );
};

export default UserProfile;

/* ---------------- HELPER COMPONENT ---------------- */

const ProfileRow = ({
  label,
  value,
  disableRequest,
  requested,
  onRequest,
}: {
  label: string;
  value: string;
  disableRequest?: boolean;
  requested?: boolean;
  onRequest?: () => void;
}) => (
  <>
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 1.5,
      }}
    >
      <Box>
        <Typography fontWeight={600}>{label}</Typography>
        <Typography color="text.secondary">{value}</Typography>
      </Box>

      {!disableRequest && (
        <Button size="small" disabled={requested} onClick={onRequest}>
          {requested ? "Request Submitted" : "Request Update"}
        </Button>
      )}
    </Box>
    <Divider />
  </>
);

/* ---------------- LABEL FORMATTER ---------------- */

const formatLabel = (key: string) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase());

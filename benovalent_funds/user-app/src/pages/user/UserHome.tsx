import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import UserNavbar from "../../components/user/UserNavbar";

const UserHome: React.FC = () => {
  const [showNominee, setShowNominee] = useState(false);

  const [nominee, setNominee] = useState({
    salutation: "",
    gender: "",
    name: "",
    aadhaar: "",
    doorNo: "",
    street: "",
    district: "",
    state: "",
    pincode: "",
    mobile: "",
    alternateMobile: "",
  });

  const handleChange = (field: string, value: string) => {
    setNominee({ ...nominee, [field]: value });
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
          Welcome Back 👋
        </Typography>

        {/* DASHBOARD CARDS */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "1fr 1fr 1fr",
            },
            gap: 3,
            mb: 4,
          }}
        >
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Active Plan</Typography>
            <Typography color="text.secondary">
              Personal Benevolent Fund
            </Typography>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Premiums Paid</Typography>
            <Typography color="text.secondary">₹ 0.00</Typography>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Next Due Date</Typography>
            <Typography color="text.secondary">Not Available</Typography>
          </Paper>
        </Box>

        {/* ADD NOMINEE BUTTON */}
        <Button
          variant="contained"
          onClick={() => setShowNominee(!showNominee)}
        >
          {showNominee ? "Cancel Nominee" : "Add Nominee Details"}
        </Button>

        {/* NOMINEE FORM */}
        {showNominee && (
          <Paper sx={{ p: 4, mt: 4 }}>
            <Typography variant="h6" fontWeight={600} mb={3}>
              Nominee Details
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
              <TextField
                select
                label="Salutation"
                value={nominee.salutation}
                onChange={(e) => handleChange("salutation", e.target.value)}
                fullWidth
              >
                <MenuItem value="Mr">Mr</MenuItem>
                <MenuItem value="Mrs">Mrs</MenuItem>
                <MenuItem value="Ms">Ms</MenuItem>
              </TextField>

              <TextField
                select
                label="Gender"
                value={nominee.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
                fullWidth
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>

              <TextField
                label="Nominee Name"
                value={nominee.name}
                onChange={(e) => handleChange("name", e.target.value)}
                fullWidth
              />

              <TextField
                label="Aadhaar Number"
                value={nominee.aadhaar}
                onChange={(e) =>
                  handleChange("aadhaar", e.target.value.replace(/\D/g, ""))
                }
                inputProps={{ maxLength: 12 }}
                fullWidth
              />

              <TextField
                label="Door No"
                value={nominee.doorNo}
                onChange={(e) => handleChange("doorNo", e.target.value)}
                fullWidth
              />

              <TextField
                label="Street"
                value={nominee.street}
                onChange={(e) => handleChange("street", e.target.value)}
                fullWidth
              />

              <TextField
                label="District"
                value={nominee.district}
                onChange={(e) => handleChange("district", e.target.value)}
                fullWidth
              />

              <TextField
                label="State"
                value={nominee.state}
                onChange={(e) => handleChange("state", e.target.value)}
                fullWidth
              />

              <TextField
                label="Pincode"
                value={nominee.pincode}
                onChange={(e) =>
                  handleChange("pincode", e.target.value.replace(/\D/g, ""))
                }
                inputProps={{ maxLength: 6 }}
                fullWidth
              />

              <TextField
                label="Nominee Mobile No"
                value={nominee.mobile}
                onChange={(e) =>
                  handleChange("mobile", e.target.value.replace(/\D/g, ""))
                }
                inputProps={{ maxLength: 10 }}
                fullWidth
              />

              <TextField
                label="User Alternate Number"
                value={nominee.alternateMobile}
                onChange={(e) =>
                  handleChange(
                    "alternateMobile",
                    e.target.value.replace(/\D/g, "")
                  )
                }
                inputProps={{ maxLength: 10 }}
                fullWidth
              />
            </Box>

            <Button variant="contained" sx={{ mt: 4 }}>
              Submit Nominee
            </Button>
          </Paper>
        )}
      </Box>
    </>
  );
};

export default UserHome;

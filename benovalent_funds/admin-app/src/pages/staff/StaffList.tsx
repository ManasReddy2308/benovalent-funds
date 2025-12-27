import React, { useState } from "react";
import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Stack,
} from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";
import { useAuthStore } from "../../store/auth.store";

/* MOCK STAFF DATA (LATER FROM BACKEND) */
const initialStaff = [
  {
    id: "STF001",
    name: "Ravi Kumar",
    email: "ravi@cloudit.com",
    approved: false,
  },
  {
    id: "STF002",
    name: "Meena Sharma",
    email: "meena@cloudit.com",
    approved: true,
  },
];

const StaffList: React.FC = () => {
  const [staffList, setStaffList] = useState(initialStaff);

  const approveStaffGlobal = useAuthStore((s) => s.approveStaff);
  const revokeStaffGlobal = useAuthStore((s) => s.revokeStaff);

  /* GRANT ACCESS */
  const grantAccess = (id: string) => {
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, approved: true } : s
      )
    );
    approveStaffGlobal();
  };

  /* REVOKE ACCESS */
  const revokeAccess = (id: string) => {
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, approved: false } : s
      )
    );
    revokeStaffGlobal();
  };

  /* DELETE STAFF */
  const deleteStaff = (id: string) => {
    setStaffList((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Manage Staff
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Staff ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {staffList.map((staff) => (
              <TableRow key={staff.id}>
                <TableCell>{staff.id}</TableCell>
                <TableCell>{staff.name}</TableCell>
                <TableCell>{staff.email}</TableCell>
                <TableCell>
                  {staff.approved ? (
                    <Chip label="Active" color="success" />
                  ) : (
                    <Chip label="Pending" color="warning" />
                  )}
                </TableCell>

                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {!staff.approved ? (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => grantAccess(staff.id)}
                      >
                        Grant Access
                      </Button>
                    ) : (
                      <Button
                        size="small"
                        variant="outlined"
                        color="warning"
                        onClick={() => revokeAccess(staff.id)}
                      >
                        Revoke Access
                      </Button>
                    )}

                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => deleteStaff(staff.id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}

            {staffList.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No staff found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </AdminLayout>
  );
};

export default StaffList;

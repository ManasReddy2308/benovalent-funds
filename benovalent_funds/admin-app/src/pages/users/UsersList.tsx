import React from "react";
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
} from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";
import { useAuthStore } from "../../store/auth.store";

/* MOCK DATA – backend later */
const users = [
  {
    id: "USR001",
    name: "Ramesh Kumar",
    email: "ramesh@gmail.com",
    mobile: "9876543210",
    status: "ACTIVE",
  },
  {
    id: "USR002",
    name: "Sita Devi",
    email: "sita@gmail.com",
    mobile: "9123456789",
    status: "PENDING",
  },
];

const UsersList: React.FC = () => {
  const role = useAuthStore((s) => s.role);

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Users List
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Status</TableCell>
              {role === "ADMIN" && <TableCell align="right">Actions</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.id}</TableCell>
                <TableCell>{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.mobile}</TableCell>
                <TableCell>
                  <Chip
                    label={u.status}
                    color={u.status === "ACTIVE" ? "success" : "warning"}
                  />
                </TableCell>

                {role === "ADMIN" && (
                  <TableCell align="right">
                    <Button size="small" variant="outlined">
                      View
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </AdminLayout>
  );
};

export default UsersList;

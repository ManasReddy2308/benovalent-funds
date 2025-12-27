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
} from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";
import { useAuthStore } from "../../store/auth.store";

/* MOCK DATA – replace with API later */
const initialRequests = [
  {
    id: "REQ001",
    userId: "USR001",
    userName: "Ramesh Kumar",
    field: "Mobile Number",
    oldValue: "9876543210",
    newValue: "9123456789",
    status: "PENDING",
  },
  {
    id: "REQ002",
    userId: "USR002",
    userName: "Sita Devi",
    field: "Address",
    oldValue: "Old Town",
    newValue: "New City",
    status: "PENDING",
  },
];

const ProfileRequests: React.FC = () => {
  const role = useAuthStore((s) => s.role);
  const [requests, setRequests] = useState(initialRequests);

  const approve = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "APPROVED" } : r
      )
    );
  };

  const reject = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "REJECTED" } : r
      )
    );
  };

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Profile Update Requests
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Request ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Field</TableCell>
              <TableCell>Old Value</TableCell>
              <TableCell>New Value</TableCell>
              <TableCell>Status</TableCell>
              {role === "ADMIN" && (
                <TableCell align="right">Actions</TableCell>
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {requests.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.id}</TableCell>
                <TableCell>
                  {r.userName} ({r.userId})
                </TableCell>
                <TableCell>{r.field}</TableCell>
                <TableCell>{r.oldValue}</TableCell>
                <TableCell>{r.newValue}</TableCell>
                <TableCell>
                  <Chip
                    label={r.status}
                    color={
                      r.status === "PENDING"
                        ? "warning"
                        : r.status === "APPROVED"
                        ? "success"
                        : "error"
                    }
                  />
                </TableCell>

                {role === "ADMIN" && (
                  <TableCell align="right">
                    {r.status === "PENDING" && (
                      <>
                        <Button
                          size="small"
                          variant="contained"
                          sx={{ mr: 1 }}
                          onClick={() => approve(r.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          onClick={() => reject(r.id)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}

            {requests.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No requests found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </AdminLayout>
  );
};

export default ProfileRequests;

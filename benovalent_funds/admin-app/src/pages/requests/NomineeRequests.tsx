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

/* MOCK DATA – replace with backend later */
const initialNomineeRequests = [
  {
    id: "NREQ001",
    userId: "USR001",
    userName: "Ramesh Kumar",
    nomineeName: "Suresh Kumar",
    relation: "Brother",
    percentage: "100%",
    status: "PENDING",
  },
  {
    id: "NREQ002",
    userId: "USR002",
    userName: "Sita Devi",
    nomineeName: "Radha Devi",
    relation: "Daughter",
    percentage: "100%",
    status: "PENDING",
  },
];

const NomineeRequests: React.FC = () => {
  const role = useAuthStore((s) => s.role);
  const [requests, setRequests] = useState(initialNomineeRequests);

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
        Nominee Requests
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Request ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Nominee Name</TableCell>
              <TableCell>Relation</TableCell>
              <TableCell>Share</TableCell>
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
                <TableCell>{r.nomineeName}</TableCell>
                <TableCell>{r.relation}</TableCell>
                <TableCell>{r.percentage}</TableCell>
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
                  No nominee requests found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </AdminLayout>
  );
};

export default NomineeRequests;

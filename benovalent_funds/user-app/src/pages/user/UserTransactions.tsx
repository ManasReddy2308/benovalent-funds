import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import UserNavbar from "../../components/user/UserNavbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

/* MOCK DATA (LATER FROM BACKEND) */
const transactions = [
  {
    id: "TXN001",
    userName: "Ramesh Kumar",
    paid: 2000,
    due: 8000,
    date: "2024-12-01",
  },
  {
    id: "TXN002",
    userName: "Ramesh Kumar",
    paid: 1500,
    due: 6500,
    date: "2025-01-01",
  },
  {
    id: "TXN003",
    userName: "Ramesh Kumar",
    paid: 1000,
    due: 5500,
    date: "2025-02-01",
  },
];

const UserTransactions: React.FC = () => {
  const [search, setSearch] = useState("");

  /* SEARCH FILTER */
  const filteredData = useMemo(() => {
    return transactions.filter((txn) =>
      Object.values(txn)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  /* EXPORT PDF */
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Transaction History", 14, 10);

    autoTable(doc, {
      head: [["Transaction ID", "User Name", "Paid", "Due Left", "Date"]],
      body: filteredData.map((t) => [
        t.id,
        t.userName,
        t.paid,
        t.due,
        t.date,
      ]),
    });

    doc.save("transactions.pdf");
  };

  /* EXPORT EXCEL */
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(blob, "transactions.xlsx");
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
          Transactions
        </Typography>

        <Paper sx={{ p: 3 }}>
          {/* SEARCH + EXPORT */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <TextField
              label="Search Transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ minWidth: 250 }}
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button variant="outlined" onClick={exportExcel}>
                Export Excel
              </Button>
              <Button variant="outlined" onClick={exportPDF}>
                Export PDF
              </Button>
            </Box>
          </Box>

          {/* TABLE */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Transaction ID</TableCell>
                  <TableCell>User Name</TableCell>
                  <TableCell>Amount Paid (₹)</TableCell>
                  <TableCell>Due Left (₹)</TableCell>
                  <TableCell>Date</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((txn) => (
                    <TableRow key={txn.id}>
                      <TableCell>{txn.id}</TableCell>
                      <TableCell>{txn.userName}</TableCell>
                      <TableCell>{txn.paid}</TableCell>
                      <TableCell>{txn.due}</TableCell>
                      <TableCell>{txn.date}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No transactions found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </>
  );
};

export default UserTransactions;

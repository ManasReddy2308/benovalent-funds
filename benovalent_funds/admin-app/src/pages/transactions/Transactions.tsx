import React, { useState } from "react";
import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  Button,
  Box,
} from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

/* MOCK DATA – replace with API later */
const initialTransactions = [
  {
    id: "TXN001",
    userId: "USR001",
    userName: "Ramesh Kumar",
    paid: 5000,
    due: 2000,
    date: "2025-01-10",
  },
  {
    id: "TXN002",
    userId: "USR002",
    userName: "Sita Devi",
    paid: 8000,
    due: 0,
    date: "2025-01-12",
  },
];

const Transactions: React.FC = () => {
  const [search, setSearch] = useState("");
  const [transactions] = useState(initialTransactions);

  const filtered = transactions.filter((t) =>
    Object.values(t)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  /* EXPORT TO EXCEL */
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    XLSX.writeFile(workbook, "transactions.xlsx");
  };

  /* EXPORT TO PDF */
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Transactions Report", 14, 10);

    (doc as any).autoTable({
      startY: 20,
      head: [["Txn ID", "User", "Paid", "Due", "Date"]],
      body: filtered.map((t) => [
        t.id,
        t.userName,
        `₹${t.paid}`,
        `₹${t.due}`,
        t.date,
      ]),
    });

    doc.save("transactions.pdf");
  };

  return (
    <AdminLayout>
      <Typography variant="h4" fontWeight={700} mb={3}>
        Transactions
      </Typography>

      <Paper sx={{ p: 3 }}>
        {/* TOP CONTROLS */}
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
            label="Search transactions"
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
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Transaction ID</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Paid Amount</TableCell>
              <TableCell>Due Amount</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell>{t.id}</TableCell>
                <TableCell>
                  {t.userName} ({t.userId})
                </TableCell>
                <TableCell>₹ {t.paid}</TableCell>
                <TableCell>₹ {t.due}</TableCell>
                <TableCell>{t.date}</TableCell>
              </TableRow>
            ))}

            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No transactions found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </AdminLayout>
  );
};

export default Transactions;

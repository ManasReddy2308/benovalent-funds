import { Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "../pages/auth/AdminLogin";
import AdminDashboard from "../pages/dashboard/AdminDashboard";
import StaffDashboard from "../pages/dashboard/StaffDashboard";
import { useAuthStore } from "../store/auth.store";
import StaffList from "../pages/staff/StaffList";
import AddStaff from "../pages/staff/AddStaff";
import AddUser from "../pages/users/AddUser";
import UsersList from "../pages/users/UsersList";
import ProfileRequests from "../pages/requests/ProfileRequests";
import NomineeRequests from "../pages/requests/NomineeRequests";
import Transactions from "../pages/transactions/Transactions";
const AppRoutes = () => {
  const { isAuthenticated, role } = useAuthStore();

  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />

      <Route
        path="/dashboard/admin"
        element={
          isAuthenticated && role === "ADMIN" ? (
            <AdminDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/dashboard/staff"
        element={
          isAuthenticated && role === "STAFF" ? (
            <StaffDashboard />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />
      <Route path="/staff" element={<StaffList />} />
      <Route path="/staff/add" element={<AddStaff />} />
      <Route path="/users/add" element={<AddUser />} />
      <Route path="/users" element={<UsersList />} />
      <Route path="/requests" element={<ProfileRequests />} />
      <Route path="/requests/nominee" element={<NomineeRequests />} />
      <Route path="/transactions" element={<Transactions />} />
    </Routes>
  );
};

export default AppRoutes;

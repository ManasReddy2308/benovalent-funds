import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/Landing/LandingPage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import PfsFinancial from "../pages/schemes/PfsFinancial";
import PfsFuneral from "../pages/schemes/PfsFuneral";

import UserHome from "../pages/user/UserHome";
import UserProfile from "../pages/user/UserProfile";
import UserTransactions from "../pages/user/UserTransactions";
import UserPremiums from "../pages/user/UserPremiums";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* SCHEMES */}
        <Route path="/schemes/pfs-financial" element={<PfsFinancial />} />
        <Route path="/schemes/pfs-funeral" element={<PfsFuneral />} />

        {/* SINGLE USER HOME */}
        <Route path="/user/home" element={<UserHome />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/transactions" element={<UserTransactions />} />
        <Route path="/user/premiums" element={<UserPremiums />} />
        {/* FALLBACK (OPTIONAL) */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;

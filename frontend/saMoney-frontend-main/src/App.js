import Withdraw from "./components/Withdraw/Withdraw";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import useCustomTheme from "./hooks/useCustomTheme.js";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect } from "react";
import { useAuthContext } from "./hooks/useAuthContext.js";

// PAGES
import Welcome from "./pages/Welcome/Welcome.jsx";
import SignIn from "./pages/SignIn/SignIn.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import DepositSlip from "./pages/DepositSlip/DepositSlip.jsx";
import SignUp from "./pages/SignUp/SignUp.jsx";
import ChangeRegulations from "./pages/ChangeRegulations/ChangeRegulations.jsx";
import AdminDashboard from "./pages/Dashboard/AdminDashboard/AdminDashboard.jsx";
import ManagerDashboard from "./pages/Dashboard/ManagerDashboard/ManagerDashboard.jsx";
import AccountantDashboard from "./pages/Dashboard/AccountantDashboard/AccountantDashboard.jsx";
import Report from "./pages/Report/Report.jsx";
import Reportsl from "./pages/Report_sl/Reportsl.jsx";
import EconomicalType from "./pages/Search/EconomicalType/EconomicalType.jsx";
import SavingList from "./pages/Search/SavingList/SavingList.jsx";
import UserEmployeeList from "./pages/EmployeeList/UserEmployeeList/UserEmployeeList.jsx";
import AdminEmployeeList from "./pages/EmployeeList/AdminEmployeeList/AdminEmployeeList.jsx";
import CustomerList from "./pages/CustomerList/CustomerList.jsx";

// COMPONENTS
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Component from "./components/SearchTable/SearchTable.jsx";

// STYLES
import styles from "./App.module.css";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword.jsx";

import RecordInterest from "./pages/RecordInterest/RecordInterest.jsx";

function App() {
  const customTheme = useCustomTheme();
  const { user } = useAuthContext();

  // const { user } = useAuthContext();
  // const { phanquyen } = user;

  return (
    <div className={styles.app}>
      <ThemeProvider theme={customTheme}>
        <CssBaseline />
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={!user ? <Welcome /> : <Navigate to="/dashboard" />}
            />
            <Route
              path="/signup"
              element={!user ? <SignUp /> : <Navigate to="/dashboard" />}
            />
            <Route
              path="/signin"
              element={!user ? <SignIn /> : <Navigate to="/dashboard" />}
            />
            <Route path="/record-interest" element={<RecordInterest />} />
            <Route path="/change-regulations" element={<ChangeRegulations />} />
            <Route path="/report" element={<Report />} />
            {/* <Route path="/admin-employee-list" element={<AdminEmployeeList />} /> */}
            <Route path="/economical-type" element={<EconomicalType />}></Route>
            <Route path="/saving-list" element={<SavingList />}></Route>
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route
              path="/admin-employee-list"
              element={<AdminEmployeeList />}
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/withdraw" element={<Withdraw />} />
            <Route path="/deposit-slip" element={<DepositSlip />} />
            <Route path="/change-regulations" element={<ChangeRegulations />} />
            <Route path="/report" element={<Report />} />
            <Route path="/economical-type" element={<EconomicalType />}></Route>
            <Route path="/reportsl" element={<Reportsl />} />
            <Route path="/customer-list" element={<CustomerList />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </ThemeProvider>
    </div>
  );
}

export default App;

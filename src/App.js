import React, { lazy, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector }             from "react-redux";
import Navbar                      from "./components/Navbar";
import Sidebar                     from "./components/Sidebar";
import Dashboard                   from "./pages/Dashboard";
import Login                       from "./pages/Login";
import Register                    from "./pages/Register";
import {
  GlobalStyle, AppWrapper, LayoutWrapper, MainContent,
} from "./App.styles";

// ── Lazy Pages ───────────────────────────────────────────────────────────────
const Patients       = lazy(() => import("./pages/Patients"));
const Appointments   = lazy(() => import("./pages/Appointments"));
const NewAppointment = lazy(() => import("./pages/NewAppointment"));
const Doctors        = lazy(() => import("./pages/Doctors"));


function App() {
  const token = useSelector((s) => s.auth.token);

  // Protected Layout wrapper
  const ProtectedLayout = () => {
    if (!token) {
      return <Navigate to="/login" replace />;
    }
    return (
      <AppWrapper>
        <Navbar />
        <LayoutWrapper>
          <Sidebar />
          <MainContent>
            <Routes>
              <Route path="/"                 element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"        element={<Dashboard />} />
              <Route path="/patients"         element={<Patients />} />
              <Route path="/appointments"     element={<Appointments />} />
              <Route path="/appointments/new" element={<NewAppointment />} />
              <Route path="/doctors"          element={<Doctors />} />
            </Routes>
          </MainContent>
        </LayoutWrapper>
      </AppWrapper>
    );
  };

  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </>
  );
}

export default App;
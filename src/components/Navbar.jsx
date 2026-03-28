import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/authSlice";
import { MedicineBoxOutlined, DashboardOutlined, LogoutOutlined } from "@ant-design/icons";
import {
  Nav, LogoGroup, LogoIcon, LogoText,
  NavRight, NavTag, NavBadge,
} from "./Navbar.styles";

const Navbar = () => {
  const dispatch = useDispatch();
  const token = useSelector((s) => s.auth.token);

  return (
    <Nav>
      <LogoGroup>
        <LogoIcon><MedicineBoxOutlined style={{ color: "#fff", fontSize: 20 }} /></LogoIcon>
        <LogoText>Medi<span>Care</span></LogoText>
      </LogoGroup>
      <NavRight>
        <NavTag>Patient Appointment Management System</NavTag>
        <NavBadge>
          <DashboardOutlined style={{ marginRight: 6 }} />
          Reception Dashboard
        </NavBadge>
        {token && (
          <NavBadge 
            style={{ cursor: "pointer", background: "rgba(255, 77, 79, 0.1)", color: "#ff4d4f", marginLeft: 10 }}
            onClick={() => dispatch(logout())}
          >
            <LogoutOutlined style={{ marginRight: 6 }} />
            Logout
          </NavBadge>
        )}
      </NavRight>
    </Nav>
  );
};

export default Navbar;
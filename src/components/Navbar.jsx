import React from "react";
import {
  Nav, LogoGroup, LogoIcon, LogoText,
  NavRight, NavTag, NavBadge,
} from "./Navbar.styles";

const Navbar = () => (
  <Nav>
    <LogoGroup>
      <LogoIcon>🏥</LogoIcon>
      <LogoText>Medi<span>Care</span></LogoText>
    </LogoGroup>
    <NavRight>
      <NavTag>Patient Appointment Management System</NavTag>
      <NavBadge>Reception Dashboard</NavBadge>
    </NavRight>
  </Nav>
);

export default Navbar;
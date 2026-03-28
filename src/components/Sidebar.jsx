import React from "react";
import { useSelector } from "react-redux";
import {
  DashboardOutlined,
  TeamOutlined,
  CalendarOutlined,
  PlusCircleOutlined,
  MedicineBoxOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import {
  SidebarWrapper, SidebarSection, SidebarLabel,
  NavItem, NavIcon, NavText, SidebarDivider, SidebarFooter,
} from "./Sidebar.styles";

const NAV_ITEMS = [
  { to: "/dashboard",        icon: <DashboardOutlined />,   label: "Dashboard"      },
  { to: "/patients",         icon: <TeamOutlined />,        label: "Patients"        },
  { to: "/appointments",     icon: <CalendarOutlined />,    label: "Appointments"    },
  { to: "/appointments/new", icon: <PlusCircleOutlined />,  label: "New Appointment" },
  { to: "/doctors",          icon: <MedicineBoxOutlined />, label: "Doctors"         },
];

const Sidebar = () => {
  const appointments = useSelector((s) => s.appointments.appointments);

  return (
    <SidebarWrapper>
      <SidebarSection>
        <SidebarLabel>Main Menu</SidebarLabel>
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.to} to={item.to}>
            <NavIcon>{item.icon}</NavIcon>
            <NavText>{item.label}</NavText>
          </NavItem>
        ))}
      </SidebarSection>

      <SidebarDivider />

      <SidebarFooter>
        <div>
          <HeartOutlined style={{ color: "#c0392b", marginRight: 6 }} />
          MediCare v1.0
        </div>
        <div style={{ marginTop: 6 }}>
          <CalendarOutlined style={{ marginRight: 6, color: "#1565c0" }} />
          Total Appointments: <strong>{appointments.length}</strong>
        </div>
      </SidebarFooter>
    </SidebarWrapper>
  );
};

export default Sidebar;

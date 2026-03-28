import React from "react";
import { Link } from "react-router-dom";
import AppointmentList from "../components/AppointmentList";
import { PageWrapper, PageTitle, AddButton } from "./Appointments.styles";

const Appointments = () => (
  <PageWrapper>
    <div className="d-flex justify-content-between align-items-center mb-3">
      <PageTitle>📅 Appointments</PageTitle>
      <AddButton as={Link} to="/appointments/new">➕ New Appointment</AddButton>
    </div>
    <AppointmentList />
  </PageWrapper>
);

export default Appointments;
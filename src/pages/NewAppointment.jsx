import React from "react";
import { Link } from "react-router-dom";
import AddAppointmentForm from "../components/AddAppointmentForm";
import { PageWrapper, PageTitle, BackLink } from "./NewAppointment.styles";

const NewAppointment = () => (
  <PageWrapper>
    <BackLink as={Link} to="/appointments">← Back to Appointments</BackLink>
    <PageTitle>➕ New Appointment</PageTitle>
    <AddAppointmentForm />
  </PageWrapper>
);

export default NewAppointment;
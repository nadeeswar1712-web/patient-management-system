import React from "react";
import UserList from "../components/UserList";
import { PageWrapper, PageTitle } from "./Patients.styles";

const Patients = () => (
  <PageWrapper>
    <PageTitle>👥 Patients</PageTitle>
    <UserList />
  </PageWrapper>
);

export default Patients;
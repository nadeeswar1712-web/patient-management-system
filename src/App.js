import React from "react";
import Navbar from "./components/Navbar";
import UserList from "./components/UserList";
import AddAppointmentForm from "./components/AddAppointmentForm";
import AppointmentList from "./components/AppointmentList";
import DoctorOverview from "./components/DoctorOverview";
import { GlobalStyle, AppWrapper, Main, HRule } from "./App.styles";

function App() {
  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <Navbar />
        <Main>
          <UserList />
          <HRule />
          <AddAppointmentForm />
          <AppointmentList />
          <HRule />
          <DoctorOverview />
        </Main>
      </AppWrapper>
    </>
  );
}

export default App;
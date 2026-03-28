import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import DoctorOverview from "../components/DoctorOverview";
import { PageWrapper, PageTitle } from "./Doctors.styles";
import { fetchDoctors } from "../features/doctorSlice";
import { fetchAppointments } from "../features/appointmentsSlice";

const Doctors = () => {
  const dispatch = useDispatch();
  const doctorStatus = useSelector((s) => s.doctors.status);
  const apptStatus   = useSelector((s) => s.appointments.status);

  useEffect(() => {
    if (doctorStatus === "idle") dispatch(fetchDoctors());
    if (apptStatus === "idle")   dispatch(fetchAppointments());
  }, [dispatch, doctorStatus, apptStatus]);

  return (
    <PageWrapper>
      <PageTitle>👨‍⚕️ Doctors</PageTitle>
      <DoctorOverview />
    </PageWrapper>
  );
};

export default Doctors;
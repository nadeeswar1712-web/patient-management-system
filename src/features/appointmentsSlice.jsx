import { createSlice } from "@reduxjs/toolkit";


// USED FOR:
// - addAppointment    → adds new row to the table
// - updateStatus      → changes Pending → Confirmed → Completed
// - deleteAppointment → removes a row

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState: { appointments: [] },
  reducers: {
    addAppointment: (state, action) => {
      state.appointments.push(action.payload);
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const appt = state.appointments.find((a) => a.id === id);
      if (appt) appt.status = status;
    },
    deleteAppointment: (state, action) => {
      state.appointments = state.appointments.filter(
        (a) => a.id !== action.payload
      );
    },
  },
});

export const { addAppointment, updateStatus, deleteAppointment } =
  appointmentsSlice.actions;
export default appointmentsSlice.reducer;
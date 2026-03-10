import { configureStore } from "@reduxjs/toolkit";
import appointmentsReducer from "../features/appointmentsSlice";
import doctorReducer from "../features/doctorSlice";
import usersReducer from "../features/usersSlice";

const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    doctors: doctorReducer,
    users: usersReducer,
  },
});

export default store;
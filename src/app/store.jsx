import { configureStore } from "@reduxjs/toolkit";
import appointmentsReducer from "../features/appointmentsSlice";
import doctorReducer       from "../features/doctorSlice";
import usersReducer        from "../features/usersSlice";
import authReducer         from "../features/authSlice";

const store = configureStore({
  reducer: {
    auth:         authReducer,
    appointments: appointmentsReducer,
    doctors:      doctorReducer,
    users:        usersReducer,
  },
});

export default store;
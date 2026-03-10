import { createSlice } from "@reduxjs/toolkit";

// USED FOR:
// - Storing the list of doctors
// - Both AddAppointmentForm (dropdown) and
//   DoctorOverview (cards) read from this same list

const doctorSlice = createSlice({
  name: "doctors",
  initialState: {
    doctors: [
      { id: 1, name: "Dr. Smith",  specialty: "Cardiology"  },
      { id: 2, name: "Dr. Patel",  specialty: "Neurology"   },
      { id: 3, name: "Dr. Lee",    specialty: "Orthopedics" },
      { id: 4, name: "Dr. Rivera", specialty: "Dermatology" },
    ],
  },
  reducers: {}, 
});

export default doctorSlice.reducer;
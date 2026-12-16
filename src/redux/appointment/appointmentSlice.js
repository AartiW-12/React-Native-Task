import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    appointments: [],
    loading: false,
    error: null,
};

export const fetchAppointments = createAsyncThunk(
    "appointments/fetchAppointments",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/appointments");
            return response.data;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || err.message
            );
        }
    }
);

// ADD APPOINTMENT
export const addAppointment = createAsyncThunk(
    "appointments/addAppointment",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post("/appointments", data);
            return response.data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const completeAppointment = createAsyncThunk(
    "appointments/completeAppointment",
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/appointments/${id}`,
                { status: "completed" }
            );

            return response.data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

export const cancelAppointment = createAsyncThunk(
    "appointments/cancelAppointment",
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/appointments/${id}`,
                { status: "cancelled" }
            );

            return response.data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const appointmentSlice = createSlice({
    name: "appointments",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchAppointments.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchAppointments.fulfilled, (state, action) => {
                state.loading = false;
                state.appointments = action.payload;
            })

            .addCase(fetchAppointments.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(addAppointment.fulfilled, (state, action) => {
                state.appointments.unshift(action.payload);
            })

            .addCase(completeAppointment.fulfilled, (state, action) => {
                const index = state.appointments.findIndex(
                    item => String(item.id) === String(action.payload.id)
                );

                if (index !== -1) {
                    state.appointments[index] = action.payload;
                }
            })

            .addCase(cancelAppointment.fulfilled, (state, action) => {
                const index = state.appointments.findIndex(
                    item => String(item.id) === String(action.payload.id)
                );

                if (index !== -1) {
                    state.appointments[index] = action.payload;
                }
            });
    },
});

export default appointmentSlice.reducer;
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    slots: [],
    loading: false,
    error: null,
};

export const fetchSlots = createAsyncThunk(
    "slots/fetchSlots",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/timeSlots");
            return response.data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const slotSlice = createSlice({
    name: "slots",
    initialState,
    reducers: {},

    extraReducers: builder => {
        builder
            .addCase(fetchSlots.pending, state => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchSlots.fulfilled, (state, action) => {
                state.loading = false;
                state.slots = action.payload;
            })

            .addCase(fetchSlots.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default slotSlice.reducer;
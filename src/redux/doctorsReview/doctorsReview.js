import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    reviews: [],
    loadingReview: false,
    errorReview: null,
};

export const addDoctorsReview = createAsyncThunk(
    "reviews/addDoctorsReview",
    async ({ doctorId, userId, review }, { rejectWithValue }) => {
        try {
            const response = await api.post("/reviews", {
                doctorId,
                userId,
                review,
                createdAt: new Date().toISOString(),
            });

            return response.data;
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const reviewSlice = createSlice({
    name: "reviews",
    initialState,
    reducers: {},

    extraReducers: builder => {
        builder
            .addCase(addDoctorsReview.pending, state => {
                state.loadingReview = true;
                state.errorReview = null;
            })

            .addCase(addDoctorsReview.fulfilled, (state, action) => {
                state.loadingReview = false;
                state.reviews.unshift(action.payload);
            })

            .addCase(addDoctorsReview.rejected, (state, action) => {
                state.loadingReview = false;
                state.errorReview = action.payload;
            });
    },
});

export default reviewSlice.reducer;
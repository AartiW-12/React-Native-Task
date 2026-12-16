
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../../services/api";

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false,
  loading: false,
  error: null,
};

const REQUEST_TIMEOUT = 10000;

// API error handling
const getErrorMessage = (err) => {
  if (err.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (!err.response) {
    return "Server unavailable. Please check your connection.";
  }

  if (err.response.status >= 500) {
    return "Server error. Please try again later.";
  }

  return (
    err.response.data?.message ||
    "Something went wrong. Please try again."
  );
};

// Remove password before saving user in Redux or AsyncStorage
const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

// Save user session
const saveSession = async (user) => {
  try {
    const token = `mock_token_${Date.now()}`;

    const safeUser = { ...user };
    delete safeUser.password;

    await AsyncStorage.setItem("Token", token);

    await AsyncStorage.setItem(
      "User",
      JSON.stringify(safeUser)
    );

    console.log("SESSION SAVED SUCCESSFULLY");

    return {
      user: safeUser,
      token,
    };

  } catch (error) {
    console.log("SAVE SESSION ERROR:", error);
    throw error;
  }
};

// LOGIN USER
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ inputValue, password }, { rejectWithValue }) => {
    try {
      const response = await api.get("/users", {
        timeout: REQUEST_TIMEOUT,
      });

      const user = response.data.find(
        (item) =>
          item.email?.toLowerCase() ===
          inputValue.trim().toLowerCase() ||
          item.mobileNumber === inputValue.trim()
      );

      if (!user || user.password !== password) {
        return rejectWithValue("Invalid email or password");
      }

      return await saveSession(user);

    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

// SIGN UP USER
export const signUpUser = createAsyncThunk(
  "auth/signUpUser",
  async (userData, { rejectWithValue }) => {
    try {
      // Check existing users
      const response = await api.get("/users", {
        timeout: 15000,
      });

      const existingUser = response.data.find(
        (item) =>
          item.email?.toLowerCase() ===
          userData.email.trim().toLowerCase() ||
          item.mobileNumber === userData.mobileNumber
      );

      if (existingUser) {
        return rejectWithValue(
          "Email or mobile number already registered"
        );
      }

      // Create new user
      const newUser = await api.post(
        "/users",
        {
          ...userData,
          name: userData.name.trim(),
          email: userData.email.trim().toLowerCase(),
        },
        {
          timeout: 15000,
        }
      );

      console.log("USER CREATED:", newUser.data);

      // Save session using setItem
      const session = await saveSession(newUser.data);

      console.log("SIGNUP SUCCESS:", session);

      return session;

    } catch (error) {
      console.log("SIGNUP ERROR:", error);

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Signup failed"
      );
    }
  }
);

// UPDATE PROFILE
export const updateProfileUser = createAsyncThunk(
  "auth/updateProfileUser",
  async ({ userId, userData }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/users/${userId}`,
        userData,
        {
          timeout: REQUEST_TIMEOUT,
        }
      );

      const safeUser = sanitizeUser(response.data);

      await AsyncStorage.setItem(
        "User",
        JSON.stringify(safeUser)
      );

      return safeUser;

    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

// RESET PASSWORD
export const resetPasswordUser = createAsyncThunk(
  "auth/resetPasswordUser",
  async ({ userId, password }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/users/${userId}`,
        { password },
        {
          timeout: REQUEST_TIMEOUT,
        }
      );

      return {
        userId,
        success: true,
      };

    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

// DELETE ACCOUNT
export const deleteAccount = createAsyncThunk(
  "auth/deleteAccount",
  async (userId, { rejectWithValue }) => {
    try {
      await api.delete(`/users/${userId}`, {
        timeout: REQUEST_TIMEOUT,
      });

      await AsyncStorage.multiRemove([
        "User",
        "Token",
      ]);

      return userId;

    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

// LOGOUT USER
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      await AsyncStorage.removeItem("User");
      await AsyncStorage.removeItem("Token");

      return true;

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const restoreSessionFromStorage = createAsyncThunk(
  "auth/restoreSessionFromStorage",
  async (_, { rejectWithValue }) => {
    try {
      const userValue = await AsyncStorage.getItem("User");
      const token = await AsyncStorage.getItem("Token");

      if (!userValue || !token) {
        return null;
      }

      return {
        user: JSON.parse(userValue),
        token,
      };

    } catch (error) {
      console.log("Session restoration failed:", error);

      await AsyncStorage.removeItem("User");
      await AsyncStorage.removeItem("Token");

      return rejectWithValue("Unable to restore session");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    clearAuthError(state) {
      state.error = null;
    },

    restoreSession(state, action) {
      state.user = sanitizeUser(action.payload.user);
      state.token = action.payload.token;
      state.isLoggedIn = true;
      state.loading = false;
    },

    logout(state) {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // SIGNUP
      .addCase(signUpUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUpUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(signUpUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // UPDATE PROFILE
      .addCase(updateProfileUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfileUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfileUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // RESET PASSWORD
      .addCase(resetPasswordUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPasswordUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(resetPasswordUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE ACCOUNT
      .addCase(deleteAccount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isLoggedIn = false;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isLoggedIn = false;
        state.loading = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // RESTORE SESSION
      .addCase(restoreSessionFromStorage.pending, (state) => {
        state.loading = true;
      })
      .addCase(restoreSessionFromStorage.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isLoggedIn = true;
        }

        state.loading = false;
      })
      .addCase(restoreSessionFromStorage.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.token = null;
        state.isLoggedIn = false;
      });
  },
});

export const {
  clearAuthError,
  restoreSession,
  logout,
} = authSlice.actions;

export default authSlice.reducer;

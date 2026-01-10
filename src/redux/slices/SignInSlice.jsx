import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginService, sendOtpService } from "../services/SignInServices";

// Send OTP
export const sendOtp = createAsyncThunk(
  "studentAuth/sendOtp",
  async (payload, { rejectWithValue }) => {
    try {
      return await sendOtpService(payload);
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to send OTP");
    }
  }
);

// Login using OTP
export const login = createAsyncThunk(
  "studentAuth/login",
  async (payload, { rejectWithValue }) => {
    try {
      return await loginService(payload);
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed");
    }
  }
);

const SignInSlice = createSlice({
  name: "studentAuth",
  initialState: {
    loading: false,
    success: false,
    error: null,
    user: null,
    uuid: localStorage.getItem("uuid") || null,
    student_id: localStorage.getItem("student_id") || null,
  },
  reducers: {
    resetAuthState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.uuid = null;
      state.student_id = null;
      localStorage.removeItem("uuid");
      localStorage.removeItem("student_id");
    },
  },
  extraReducers: (builder) => {
    builder
      // SEND OTP
      .addCase(sendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.user = action.payload;
        state.uuid = action.payload.uuid;
        state.student_id = action.payload.student_id;

        // // 🔥 STORE IN LOCALSTORAGE
        // localStorage.setItem("uuid", action.payload.uuid);
        // localStorage.setItem(
        //   "student_id",
        //   action.payload.student_id.toString()
        // );
        // 🔥 STORE IN LOCALSTORAGE
        localStorage.setItem("uuid", action.payload.uuid);
        localStorage.setItem("student_id", action.payload.student_id);

      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetAuthState, logout } = SignInSlice.actions;
export default SignInSlice.reducer;

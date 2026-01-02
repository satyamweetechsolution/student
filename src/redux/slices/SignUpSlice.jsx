import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import SignUpServices from "../services/SignUpServices";

export const registerStudent = createAsyncThunk(
  "student/register",
  async (studentData, thunkAPI) => {
    try {
      return await SignUpServices.registerStudent(studentData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
);

const SignUpSlice = createSlice({
  name: "student",
  initialState: {
    student: null,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
  },
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerStudent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerStudent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.student = action.payload;
      })
      .addCase(registerStudent.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = SignUpSlice.actions;
export default SignUpSlice.reducer;


import { deleteStudent, getAllStudents, getStudentByFilter, getStudentById, updateStudent } from "@/redux/services/student/StudentServices";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchStudents = createAsyncThunk(
    "students/fetchAll",
    async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
        try {
            const res = await getAllStudents({ page, limit });
            return res;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch students"
            );
        }
    }
)

export const fetchStudentsByFilter = createAsyncThunk(
    "students/fetchFilter",
    async ({ filters = {}, page = 1, limit = 10 }, { rejectWithValue }) => {
        try {
            const res = await getStudentByFilter(filters, { page, limit });
            return res;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch students by filter"
            );
        }
    }
)

export const fetchStudentById = createAsyncThunk(
    "students/fetchById",
    async (id, { rejectWithValue }) => {
        try {
            const res = await getStudentById(id);
            return res;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch students by id"
            );
        }
    }
);

export const editStudent = createAsyncThunk(
    "students/edit",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await updateStudent(id, data);
            return res;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update students"
            );
        }
    }
);

export const removeStudent = createAsyncThunk(
    "students/delete",
    async ({ id, user_name }, { rejectWithValue }) => {
        try {
            const res = await deleteStudent(id, { user_name });
            return { id, ...res };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to delete students"
            );
        }
    }
);

const initialState = {
    data: [],
    loading: false,
    error: null,
    currentItem: null,
    pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 10
    },
    success: false,
};

const studentsSlice = createSlice({
    name: "students",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSuccess: (state) => {
            state.success = false;
        },
        setCurrentPage: (state, action) => {
            state.pagination.currentPage = action.payload;
        },
        setItemsPerPage: (state, action) => {
            state.pagination.itemsPerPage = action.payload;
        },
        resetStudents: () => initialState
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudents.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.loading = false;
                state.data = Array.isArray(action.payload.data) ? action.payload.data : [];

                const pg = action.payload.pagination || {};
                state.pagination = {
                    currentPage: pg.page || 1,
                    totalPages: pg.totalPages || 1,
                    totalItems: pg.total || state.data.length,
                    itemsPerPage: pg.limit || 10,
                };
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    typeof action.payload === "string"
                        ? action.payload
                        : action.payload?.message || "Something went wrong";
            })
            .addCase(fetchStudentsByFilter.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentsByFilter.fulfilled, (state, action) => {
                state.loading = false;
                state.data = Array.isArray(action.payload.data) ? action.payload.data : [];

                const pg = action.payload.pagination || {};
                state.pagination = {
                    currentPage: pg.page || 1,
                    totalPages: pg.totalPages || 1,
                    totalItems: pg.total || state.data.length,
                    itemsPerPage: pg.limit || 10,
                };
            })
            .addCase(fetchStudentsByFilter.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    typeof action.payload === "string"
                        ? action.payload
                        : action.payload?.message || "Something went wrong";
            })

            .addCase(fetchStudentById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStudentById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentItem = action.payload;
            })
            .addCase(fetchStudentById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(editStudent.fulfilled, (state, action) => {
                const index = state.data.findIndex((admin) => admin.id === action.payload.id);
                if (index !== -1) {
                    state.data[index] = action.payload;
                }
            })
            .addCase(editStudent.rejected, (state, action) => {
                state.error = action.payload;
            })

            .addCase(removeStudent.fulfilled, (state, action) => {
                state.data = state.data.filter((admin) => admin.id !== action.payload.id);
            })
            .addCase(removeStudent.rejected, (state, action) => {
                state.error = action.payload;
            });
    }
});

export const {
    clearError,
    clearSuccess,
    setCurrentPage,
    setItemsPerPage,
    resetStudents
} = studentsSlice.actions;

export default studentsSlice.reducer;
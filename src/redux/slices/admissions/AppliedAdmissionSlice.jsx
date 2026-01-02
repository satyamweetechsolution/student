import { getAllAppliedAdmissions } from '@/redux/services/admissions/AppliedAdmissionsServices';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchAppliedAdmission = createAsyncThunk(
    'appliedAdmission/fetchAll',
    async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
        try {
            const data = await getAllAppliedAdmissions(page, limit);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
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
        itemsPerPage: 10,
    },
    success: false,
};

// Slice
const appliedAdmissionSlice = createSlice({
    name: 'appliedAdmission',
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
        resetAdmissionOpen: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            // Fetch all
            .addCase(fetchAppliedAdmission.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAppliedAdmission.fulfilled, (state, action) => {
                state.loading = false;
                state.data = Array.isArray(action.payload.data) ? action.payload.data : [];

                const pg = {
                    currentPage: action.payload.currentPage,
                    totalPages: action.payload.totalPages,
                    totalItems: action.payload.totalItems,
                    limit: action.payload.pageSize
                };

                state.pagination = {
                    currentPage: pg.currentPage || 1,
                    totalPages: pg.totalPages || 1,
                    totalItems: pg.totalItems || state.data.length,
                    itemsPerPage: pg.limit || 10
                };
            })
            .addCase(fetchAppliedAdmission.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === 'string' ? action.payload : action.payload?.message || 'Something went wrong';
            })

    },
});

export const { clearError, clearSuccess, setCurrentPage, setItemsPerPage, resetAdmissionOpen } = appliedAdmissionSlice.actions;
export default appliedAdmissionSlice.reducer;

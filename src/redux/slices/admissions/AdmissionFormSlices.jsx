import { createAdmissionForm } from '@/redux/services/admissions/AdmissionsFormServices';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const addAdmissionForm = createAsyncThunk(
    'admissionForm/create',
    async (payload, { rejectWithValue }) => {
        try {
            const data = await createAdmissionForm(payload);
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

const admissionFormSlice = createSlice({
    name: 'admissionForm',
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
        resetAdmissionForm: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(addAdmissionForm.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(addAdmissionForm.fulfilled, (state, action) => {
                state.loading = false;
                state.data.push(action.payload);
                state.success = true;
            })
            .addCase(addAdmissionForm.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })
    },
});

export const { clearError, clearSuccess, setCurrentPage, setItemsPerPage, resetAdmissionForm } = admissionFormSlice.actions;
export default admissionFormSlice.reducer;

import { ApplicationFieldService, createAdmissionField, getAllAdmissionField } from '@/redux/services/admissions/ApplyAdmissionsServices';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchAdmissionField = createAsyncThunk(
    'admissionField/fetchAll',
    async ({ admission_open_id = null } = {}, { rejectWithValue }) => {
        try {
            const data = await getAllAdmissionField(admission_open_id);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const addAdmissionField = createAsyncThunk(
    'admissionField/create',
    async (payload, { rejectWithValue }) => {
        try {
            const data = await createAdmissionField(payload);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const fetchApplicationFields = createAsyncThunk(
    "applicationFields/fetchByAdmissionId",
    async (id = "", thunkAPI) => {
        try {
            const result = await ApplicationFieldService(id);

            return result.data || [];   // 👈 backend returns { data: [...] }
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data || "Error fetching fields"
            );
        }
    }
);

const initialState = {
    data: [],
    loading: false,
    fields: [],
    error: null,
    currentItem: null,
    success: false,
};

const admissionFieldSlice = createSlice({
    name: 'admissionField',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSuccess: (state) => {
            state.success = false;
        },
        resetAdmissionField: () => initialState,
    },


    extraReducers: (builder) => {
        builder

            // Fetch all
            .addCase(fetchAdmissionField.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAdmissionField.fulfilled, (state, action) => {
                state.loading = false;
                state.data = Array.isArray(action.payload.data) ? action.payload.data : [];
                console.log('✅ Redux store updated with:', state.data.length, 'filtered items');
            })
            .addCase(fetchAdmissionField.rejected, (state, action) => {
                state.loading = false;
                state.error = typeof action.payload === "string"
                    ? action.payload
                    : action.payload?.message || "Something went wrong";
            })

            // Create
            .addCase(addAdmissionField.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(addAdmissionField.fulfilled, (state, action) => {
                state.loading = false;
                state.data.push(action.payload);
                state.success = true;
            })
            .addCase(addAdmissionField.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // ✅ FIXED — Correct use of builder.addCase
            .addCase(fetchApplicationFields.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchApplicationFields.fulfilled, (state, action) => {
                state.loading = false;
                state.fields = action.payload;
            })
            .addCase(fetchApplicationFields.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error fetching application fields";
            });
    }

});

export const { clearError, clearSuccess, resetAdmissionField } = admissionFieldSlice.actions;
export default admissionFieldSlice.reducer;

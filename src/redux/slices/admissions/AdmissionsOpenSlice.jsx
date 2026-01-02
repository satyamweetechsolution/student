import { createAdmissionOpen, deleteAdmissionOpen, getAdmissionOpenById, getAllAdmissionOpen, updateAdmissionOpen } from '@/redux/services/admissions/AdmissionsOpenServices';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchAdmissionOpen = createAsyncThunk(
  'admissionOpen/fetchAll',
  async ({ page = 1, limit = 10 } = {}, { rejectWithValue }) => {
    try {
      const data = await getAllAdmissionOpen(page, limit);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchAdmissionOpenById = createAsyncThunk(
  'admissionOpen/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const data = await getAdmissionOpenById(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const addAdmissionOpen = createAsyncThunk(
  'admissionOpen/create',
  async (payload, { rejectWithValue }) => {
    try {
      const data = await createAdmissionOpen(payload);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const editAdmissionOpen = createAsyncThunk(
  'admissionOpen/update',
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const data = await updateAdmissionOpen(id, payload);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteAdmissionOpens = createAsyncThunk(
  'admissionOpen/delete',
  async (id, { rejectWithValue }) => {
    try {
      const data = await deleteAdmissionOpen(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Initial state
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
const admissionOpenSlice = createSlice({
  name: 'admissionOpen',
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
      .addCase(fetchAdmissionOpen.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdmissionOpen.fulfilled, (state, action) => {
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
      .addCase(fetchAdmissionOpen.rejected, (state, action) => {
        state.loading = false;
        state.error = typeof action.payload === 'string' ? action.payload : action.payload?.message || 'Something went wrong';
      })

      // Create
      .addCase(addAdmissionOpen.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addAdmissionOpen.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload);
        state.success = true;
      })
      .addCase(addAdmissionOpen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // Fetch by ID
      .addCase(fetchAdmissionOpenById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdmissionOpenById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentItem = action.payload;
      })
      .addCase(fetchAdmissionOpenById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update
      .addCase(editAdmissionOpen.fulfilled, (state, action) => {
        const index = state.data.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.data[index] = action.payload;
        }
        state.success = true;
      })
      .addCase(editAdmissionOpen.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      })

      // Delete
      .addCase(deleteAdmissionOpens.fulfilled, (state, action) => {
        state.data = state.data.filter((item) => item.id !== action.payload.id);
        state.success = true;
      })
      .addCase(deleteAdmissionOpens.rejected, (state, action) => {
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { clearError, clearSuccess, setCurrentPage, setItemsPerPage, resetAdmissionOpen } = admissionOpenSlice.actions;
export default admissionOpenSlice.reducer;

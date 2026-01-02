import { getAllInstitute, getInstituteById } from "@/redux/services/institute/InstituteServices";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export const fetchInstitutes = createAsyncThunk(
    "institute/fetchAll",
    async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
        try {
            const response = await getAllInstitute({ page, limit });
            return response;
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || "Failed to fetch institutes"
            );
        }
    }
);

export const fetchInstituteById = createAsyncThunk(
    'institute/fetchById',
    async (id, { rejectWithValue }) => {
        try {
            const data = await getInstituteById(id);
            return data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);


const instituteSlice = createSlice({
    name: "institute",
    initialState: {
        list: [],
        isLoading: false,
        error: null,
        phoneTypes: [],
        phoneTypesLoading: false,
        phoneTypesError: null,
        pagination: {
            currentPage: 1,
            itemsPerPage: 10,
            totalItems: 0,
            totalPages: 1,
        },
    },
    reducers: {
        setCurrentPage: (state, action) => {
            state.pagination.currentPage = action.payload;
        },
        setItemsPerPage: (state, action) => {
            state.pagination.itemsPerPage = action.payload;
            state.pagination.currentPage = 1;
        },
        setPagination: (state, action) => {
            state.pagination = { ...state.pagination, ...action.payload };
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchInstitutes.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchInstitutes.fulfilled, (state, action) => {
                state.isLoading = false;
                const responseData = action.payload;
                const rawList = responseData?.data || [];
                state.list = rawList.map((inst) => {
                    if (inst.instituteMapping?.length > 0) {
                        const mapping = inst.instituteMapping[0];
                        const primary = mapping.institutePrimaryDetails || {};
                        const location = mapping.InstituteLocationsDetails || {};
                        const basic = mapping.InstituteBasicDetails || {};
                        const degrees = mapping.instituteDegree?.details?.map((deg) => ({
                            degree_detail_id: deg.degree_detail_id,
                            degree: deg.degreeType?.degree || "N/A",
                        })) || [];

                        return {
                            id: inst.id,
                            name: primary.name || "N/A",
                            logo: primary.clg_profile_image_link || null,
                            slogan: basic.slogan || "",
                            type: inst.instituteType?.title || "N/A",
                            address: location.address || "N/A",
                            city: location.city?.name || "N/A",
                            state: location.state?.name || "N/A",
                            isActive: inst.status === true,
                            status: inst.status === true ? "Active" : "Inactive",
                            verified: inst.varified === true,
                            createdAt: inst.created_at,
                        };

                    }
                    return {
                        id: inst.id,
                        name: "N/A",
                        logo: null,
                        slogan: "",
                        type: "N/A",
                        address: "N/A",
                        city: "N/A",
                        state: "N/A",
                        isActive: inst.status === true,
                        status: inst.status === true ? "Active" : "Inactive",
                        verified: inst.varified === true,
                        createdAt: inst.created_at,
                        raw: inst,
                    };
                });
                state.pagination = {
                    currentPage: responseData?.currentPage || 1,
                    itemsPerPage: responseData?.pageSize || 10,
                    totalItems: responseData?.totalItems || 0,
                    totalPages: responseData?.totalPages || 1,
                };
            })
            .addCase(fetchInstitutes.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(fetchInstituteById.fulfilled, (state, action) => {
                state.currentItem = action.payload;
            })
            .addCase(fetchInstituteById.rejected, (state, action) => {
                state.error = action.payload;
            })
    },
});

export const {
    setCurrentPage,
    setItemsPerPage,
    setPagination,
    clearError,
} = instituteSlice.actions;

export default instituteSlice.reducer;

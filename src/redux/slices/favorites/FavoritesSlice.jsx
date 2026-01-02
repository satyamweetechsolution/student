// import { addFavoriteInstituteService, fetchFavoriteInstitutesService } from "@/redux/services/favorites/FavoritesServices";
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// export const fetchFavoriteInstitutes = createAsyncThunk(
//     "favoriteInstitute/fetch",
//     async (params, { rejectWithValue }) => {
//         try {
//             const res = await fetchFavoriteInstitutesService(params);
//             return res;
//         } catch (error) {
//             return rejectWithValue(
//                 error.response?.data || "Failed to fetch favorite institutes"
//             );
//         }
//     }
// );

// export const addFavoriteInstitute = createAsyncThunk(
//     "favoriteInstitute/add",
//     async ({ institute_id }, { rejectWithValue }) => {
//         try {
//             return await addFavoriteInstituteService({ institute_id });
//         } catch (error) {
//             return rejectWithValue(
//                 error.response?.data || "Failed to add favorite institute"
//             );
//         }
//     }
// );



// const favoriteInstituteSlice = createSlice({
//     name: "favoriteInstitute",
//     initialState: {
//         list: [],
//         totalItems: 0,
//         currentPage: 1,
//         totalPages: 1,
//         pageSize: 10,
//         isLoading: false,
//         error: null,
//     },
//     reducers: {},
//     extraReducers: (builder) => {
//         builder
//             .addCase(fetchFavoriteInstitutes.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(fetchFavoriteInstitutes.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.list = action.payload?.data || [];
//                 state.totalItems = action.payload?.totalItems || 0;
//                 state.currentPage = action.payload?.currentPage || 1;
//                 state.totalPages = action.payload?.totalPages || 1;
//                 state.pageSize = action.payload?.pageSize || 10;
//             })
//             .addCase(fetchFavoriteInstitutes.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })

//             .addCase(addFavoriteInstitute.pending, (state) => {
//                 state.isLoading = true;
//                 state.error = null;
//             })
//             .addCase(addFavoriteInstitute.fulfilled, (state) => {
//                 state.isLoading = false;
//             })
//             .addCase(addFavoriteInstitute.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             });
//     },
// });

// export default favoriteInstituteSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchFavoriteInstitutesService,
    toggleFavoriteInstituteService
} from "@/redux/services/favorites/FavoritesServices";

// Fetch favorite institutes
export const fetchFavoriteInstitutes = createAsyncThunk(
    "favoriteInstitute/fetch",
    async (params, { rejectWithValue }) => {
        try {
            const res = await fetchFavoriteInstitutesService(params);
            return res;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Failed to fetch favorite institutes");
        }
    }
);

// Toggle favorite institute
export const toggleFavoriteInstitute = createAsyncThunk(
    "favoriteInstitute/toggle",
    async (instituteId, { rejectWithValue }) => {
        try {
            await toggleFavoriteInstituteService(instituteId);
            return instituteId;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Favorite toggle failed");
        }
    }
);

const favoriteInstituteSlice = createSlice({
    name: "favoriteInstitute",
    initialState: {
        list: [],
        favoriteIds: [],
        totalItems: 0,   // ✅ add this
        currentPage: 1,  // ✅ add default
        totalPages: 1,   // ✅ add default
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFavoriteInstitutes.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchFavoriteInstitutes.fulfilled, (state, action) => {
                state.isLoading = false; 

                state.list = action.payload?.data || [];
                state.favoriteIds = state.list.map(
                    item => item.favorite_institute_id
                );
                state.totalItems = action.payload?.totalItems || 0;
                state.currentPage = action.payload?.currentPage || 1;
                state.totalPages = action.payload?.totalPages || 1;
            })
            .addCase(fetchFavoriteInstitutes.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
        .addCase(toggleFavoriteInstitute.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(toggleFavoriteInstitute.fulfilled, (state, action) => {
            state.isLoading = false;
            const id = action.payload;

            if (state.favoriteIds.includes(id)) {
                state.favoriteIds = state.favoriteIds.filter(fid => fid !== id);
            } else {
                state.favoriteIds.push(id);
            }
        })
        .addCase(toggleFavoriteInstitute.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        });
},
});

export default favoriteInstituteSlice.reducer;
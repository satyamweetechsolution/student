// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import {
//     fetchFavoriteInstitutesService,
//     toggleFavoriteInstituteService
// } from "@/redux/services/favorites/FavoritesServices";

// // Fetch favorite institutes
// export const fetchFavoriteInstitutes = createAsyncThunk(
//     "favoriteInstitute/fetch",
//     async (params, { rejectWithValue }) => {
//         try {
//             const res = await fetchFavoriteInstitutesService(params);
//             return res;
//         } catch (error) {
//             return rejectWithValue(error.response?.data || "Failed to fetch favorite institutes");
//         }
//     }
// );

// // Toggle favorite institute
// export const toggleFavoriteInstitute = createAsyncThunk(
//     "favoriteInstitute/toggle",
//     async (instituteId, { rejectWithValue }) => {
//         try {
//             await toggleFavoriteInstituteService(instituteId);
//             return instituteId;
//         } catch (error) {
//             return rejectWithValue(error.response?.data || "Favorite toggle failed");
//         }
//     }
// );

// const favoriteInstituteSlice = createSlice({
//     name: "favoriteInstitute",
//     initialState: {
//         list: [],
//         favoriteIds: [],
//         totalItems: 0,   // ✅ add this
//         currentPage: 1,  // ✅ add default
//         totalPages: 1,   // ✅ add default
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
//                 state.favoriteIds = state.list.map(
//                     item => item.favorite_institute_id
//                 );
//                 state.totalItems = action.payload?.totalItems || 0;
//                 state.currentPage = action.payload?.currentPage || 1;
//                 state.totalPages = action.payload?.totalPages || 1;
//             })
//             .addCase(fetchFavoriteInstitutes.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.error = action.payload;
//             })
//         .addCase(toggleFavoriteInstitute.pending, (state) => {
//             state.isLoading = true;
//             state.error = null;
//         })
//         .addCase(toggleFavoriteInstitute.fulfilled, (state, action) => {
//             state.isLoading = false;
//             const id = action.payload;

//             if (state.favoriteIds.includes(id)) {
//                 state.favoriteIds = state.favoriteIds.filter(fid => fid !== id);
//             } else {
//                 state.favoriteIds.push(id);
//             }
//         })
//         .addCase(toggleFavoriteInstitute.rejected, (state, action) => {
//             state.isLoading = false;
//             state.error = action.payload;
//         });
// },
// });

// export default favoriteInstituteSlice.reducer;




import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchFavoriteInstitutesService,
    toggleFavoriteInstituteService,
} from "@/redux/services/favorites/FavoritesServices";

// ================= FETCH FAVORITES =================
export const fetchFavoriteInstitutes = createAsyncThunk(
    "favoriteInstitute/fetch",
    async (params, { rejectWithValue }) => {
        try {
            const res = await fetchFavoriteInstitutesService(params);
            return res;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || "Failed to fetch favorite institutes"
            );
        }
    }
);

// ================= TOGGLE FAVORITE =================
export const toggleFavoriteInstitute = createAsyncThunk(
    "favoriteInstitute/toggle",
    async ({ instituteId, favoriteId }, { rejectWithValue }) => {
        try {
            // REMOVE favorite
            if (favoriteId) {
                await toggleFavoriteInstituteService(favoriteId);
                return { instituteId, removed: true };
            }

            // ADD favorite
            const res = await toggleFavoriteInstituteService(instituteId);
            return {
                instituteId,
                favoriteId: res.favorite_institute_id,
                added: true,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data || "Favorite toggle failed"
            );
        }
    }
);

const favoriteInstituteSlice = createSlice({
    name: "favoriteInstitute",
    initialState: {
        list: [],
        favoriteIds: [],        // instituteIds
        favoriteMap: {},        // { instituteId: favoriteId }
        totalItems: 0,
        currentPage: 1,
        totalPages: 1,
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // ===== FETCH =====
            .addCase(fetchFavoriteInstitutes.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchFavoriteInstitutes.fulfilled, (state, action) => {
                state.isLoading = false;

                state.list = action.payload?.data || [];
                state.favoriteIds = [];
                state.favoriteMap = {};

                state.list.forEach((item) => {
                    state.favoriteIds.push(item.institute_id);
                    state.favoriteMap[item.institute_id] =
                        item.favorite_institute_id;
                });

                state.totalItems = action.payload?.totalItems || 0;
                state.currentPage = action.payload?.currentPage || 1;
                state.totalPages = action.payload?.totalPages || 1;
            })
            .addCase(fetchFavoriteInstitutes.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // ===== TOGGLE =====
            .addCase(toggleFavoriteInstitute.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(toggleFavoriteInstitute.fulfilled, (state, action) => {
                state.isLoading = false;
                const { instituteId, favoriteId, added, removed } =
                    action.payload;

                if (removed) {
                    state.favoriteIds = state.favoriteIds.filter(
                        (id) => id !== instituteId
                    );
                    delete state.favoriteMap[instituteId];
                }

                if (added) {
                    state.favoriteIds.push(instituteId);
                    state.favoriteMap[instituteId] = favoriteId;
                }
            })
            .addCase(toggleFavoriteInstitute.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    },
});

export default favoriteInstituteSlice.reducer;

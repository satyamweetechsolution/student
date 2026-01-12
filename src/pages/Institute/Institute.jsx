// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Heart, MapPin } from "lucide-react";
// import logo from "../../assets/scolage.svg";

// import { fetchInstitutes } from "@/redux/slices/institute/InstituteSlice";
// import {
//     toggleFavoriteInstitute,
//     fetchFavoriteInstitutes
// } from "@/redux/slices/favorites/FavoritesSlice";
// import DashboardLayout from "@/components/DashboardLayout";
// import { useNavigate } from "react-router-dom";

// function Institute() {
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const { list, isLoading, error, pagination } =
//         useSelector((state) => state.institute);

//     const { favoriteIds = [] } =
//         useSelector((state) => state.favoriteInstitute);

//     useEffect(() => {
//         dispatch(fetchInstitutes({
//             page: pagination.currentPage,
//             limit: pagination.itemsPerPage,
//         }));

//         dispatch(fetchFavoriteInstitutes({ page: 1, limit: 100 }));
//     }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);

//     const handleFavoriteClick = (id) => {
//         dispatch(toggleFavoriteInstitute(id));
//     };

//     if (isLoading) {
//         return (
//             <DashboardLayout>
//                 <div className="p-6 text-center">Loading institutes...</div>
//             </DashboardLayout>
//         );
//     }

//     if (error) {
//         return (
//             <DashboardLayout>
//                 <div className="p-6 text-center text-red-500">{error}</div>
//             </DashboardLayout>
//         );
//     }

//     return (
//         <DashboardLayout>
//             <div className="p-6">
//                 {isLoading ? (
//                     <div className="text-center">Loading institutes...</div>
//                 ) : list?.length === 0 ? (
//                     <div className="text-center text-gray-500">No data</div>
//                 ) : (
//                     <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4 bg-gray-50">
//                         {list.map((institute) => {
//                             const isFavorite = favoriteIds.includes(institute.id);

//                             return (
//                                 <div
//                                     key={institute.id}
//                                     onClick={() => navigate(`/institute/${institute.id}`)}
//                                     className="w-full rounded-xl border bg-white shadow-sm overflow-hidden"
//                                 >
//                                     <div className="relative">
//                                         <img
//                                             src={institute.institutePrimaryDetails?.clg_profile_image_link || logo}
//                                             alt={institute.institutePrimaryDetails?.name || institute.name || "No data"}
//                                             className="h-[200px] w-full"
//                                         />

//                                         <div
//                                             onClick={(e) => {
//                                                 e.stopPropagation();
//                                                 handleFavoriteClick(institute.id);
//                                             }}
//                                             className="absolute top-2 right-2 bg-gray-200 p-1.5 rounded-full shadow cursor-pointer"
//                                         >
//                                             <Heart
//                                                 size={20}
//                                                 className={isFavorite ? "text-red-500 fill-red-500" : "text-gray-600"}
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="p-3 space-y-1">
//                                         <h3 className="font-semibold text-sm">
//                                             {institute.institutePrimaryDetails?.name || institute.name || "No data"}
//                                         </h3>

//                                         <p className="text-xs text-gray-500 flex items-center gap-1">
//                                             <MapPin size={12} />
//                                             {institute.city || "No data"}, {institute.state || "No data"}
//                                         </p>

//                                         <p className="text-[11px] text-gray-400">
//                                             {institute.address || "No data"}
//                                         </p>

//                                         {institute.verified && (
//                                             <span className="inline-block text-[11px] text-green-700 bg-green-100 px-2 py-0.5 rounded-md mt-1">
//                                                 Verified Institute
//                                             </span>
//                                         )}

//                                         <span
//                                             className={`inline-block ml-2 text-[11px] px-2 py-0.5 rounded-md ${institute.isActive ? "text-green-700 bg-green-100" : "text-red-700 bg-red-100"
//                                                 }`}
//                                         >
//                                             {institute.status || "No data"}
//                                         </span>
//                                     </div>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 )}
//             </div>
//         </DashboardLayout>

//     );
// }

// export default Institute;   




import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Heart, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/scolage.svg";
import DashboardLayout from "@/components/DashboardLayout";

import { fetchInstitutes } from "@/redux/slices/institute/InstituteSlice";
import {
    fetchFavoriteInstitutes,
    toggleFavoriteInstitute,
} from "@/redux/slices/favorites/FavoritesSlice";

function Institute() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { list, isLoading, error, pagination } = useSelector(
        (state) => state.institute
    );

    const { favoriteIds, favoriteMap } = useSelector(
        (state) => state.favoriteInstitute
    );

    useEffect(() => {
        dispatch(
            fetchInstitutes({
                page: pagination.currentPage,
                limit: pagination.itemsPerPage,
            })
        );

        dispatch(fetchFavoriteInstitutes({ page: 1, limit: 100 }));
    }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);

    const handleFavoriteClick = (instituteId) => {
        dispatch(
            toggleFavoriteInstitute({
                instituteId,
                favoriteId: favoriteMap[instituteId] || null,
            })
        );
    };

    if (isLoading) {
        return (
            <DashboardLayout>
                <div className="p-6 text-center">Loading institutes...</div>
            </DashboardLayout>
        );
    }

    if (error) {
        return (
            <DashboardLayout>
                <div className="p-6 text-center text-red-500">
                    {error}
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="p-6">
                {list?.length === 0 ? (
                    <div className="text-center text-gray-500">
                        No data
                    </div>
                ) : (
                    <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4">
                        {list.map((institute) => {
                            const isFavorite = favoriteIds.includes(
                                institute.id
                            );

                            return (
                                <div
                                    key={institute.id}
                                    onClick={() =>
                                        navigate(
                                            `/institute/${institute.id}`
                                        )
                                    }
                                    className="rounded-xl border bg-white shadow-sm overflow-hidden cursor-pointer"
                                >
                                    <div className="relative">
                                        <img
                                            src={
                                                institute
                                                    .institutePrimaryDetails
                                                    ?.clg_profile_image_link ||
                                                logo
                                            }
                                            alt={
                                                institute
                                                    .institutePrimaryDetails
                                                    ?.name ||
                                                institute.name ||
                                                "Institute"
                                            }
                                            className="h-[200px] w-full object-cover"
                                        />

                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleFavoriteClick(
                                                    institute.id
                                                );
                                            }}
                                            className="absolute top-2 right-2 bg-gray-200 p-1.5 rounded-full shadow"
                                        >
                                            <Heart
                                                size={20}
                                                className={
                                                    isFavorite
                                                        ? "text-red-500 fill-red-500"
                                                        : "text-gray-600"
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="p-3 space-y-1">
                                        <h3 className="font-semibold text-sm">
                                            {institute
                                                .institutePrimaryDetails
                                                ?.name ||
                                                institute.name ||
                                                "No data"}
                                        </h3>

                                        <p className="text-xs text-gray-500 flex items-center gap-1">
                                            <MapPin size={12} />
                                            {institute.city || "No data"},{" "}
                                            {institute.state || "No data"}
                                        </p>

                                        <p className="text-[11px] text-gray-400">
                                            {institute.address || "No data"}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}

export default Institute;

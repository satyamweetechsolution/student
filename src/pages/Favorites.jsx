import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "@/components/DashboardLayout";
import logo from "../assets/scolage.svg";
import { fetchFavoriteInstitutes } from "@/redux/slices/favorites/FavoritesSlice";

const Favorites = () => {
    const dispatch = useDispatch();
    const [page, setPage] = useState(1);
    const limit = 10;

    const {
        list,
        totalPages,
        isLoading,
        error
    } = useSelector((state) => state.favoriteInstitute);
    console.log("Favorites list:", list);

    useEffect(() => {
        dispatch(fetchFavoriteInstitutes({ page, limit }));
    }, [dispatch, page]);


    return (
        <DashboardLayout>
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-6">Favorites</h1>

                {!isLoading && list?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {list.map((item) => {
                            const details =
                                item?.institute?.institutePrimaryDetails?.[0];

                            const imageUrl =
                                details?.clg_profile_image_link?.startsWith("blob:")
                                    ? logo
                                    : details?.clg_profile_image_link || logo;
                            return (
                                <div
                                    key={item.favorite_institute_id}
                                    className="bg-white rounded-xl shadow-md overflow-hidden"
                                >
                                    {/* <img
                                        src={details?.clg_profile_image_link || logo}
                                        className="w-full h-[200px]"
                                        alt={details?.name || "Institute"}
                                    /> */}


                                    <img
                                        src={imageUrl}
                                        className="w-full h-[200px]"
                                        alt={details?.name}
                                    />


                                    <div className="p-4">
                                        <h3 className="text-sm font-semibold">
                                            {details?.name || "N/A"}
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            {details?.domain_name && details?.tld
                                                ? `${details.domain_name}.${details.tld}`
                                                : "N/A"}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}

                {!isLoading && list?.length === 0 && (
                    <p>No favorites found</p>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Favorites;

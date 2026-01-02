// import { baseUrl } from "@/apiurl/BaseUrl";
// import { apiInstance } from "../ApiInstance";

// export const fetchFavoriteInstitutesService = async ({ page = 1, limit = 10 }) => {
//     const token = localStorage.getItem("uuid");
//     try {
//         const response = await apiInstance.get(`${baseUrl}/favorite-institute`, {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//                 "Content-Type": "application/json",
//             },
//             params: {
//                 page: parseInt(page),
//                 limit: parseInt(limit)
//             }
//         });

//         return response.data;
//     } catch (error) {
//         throw error;
//     }
// };

// // ✅ ADD Favorite Institute (NEW)
// export const addFavoriteInstituteService = async ({ institute_id }) => {
//     const token = localStorage.getItem("uuid");

//     const response = await apiInstance.post(
//         `${baseUrl}/favorite-institute`,
//         { institute_id },
//         {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//                 "Content-Type": "application/json",
//             },
//         }
//     );

//     return response.data;
// };




import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";

// Fetch favorite institutes
export const fetchFavoriteInstitutesService = async ({ page = 1, limit = 10 }) => {
    const token = localStorage.getItem("uuid");
    try {
        const response = await apiInstance.get(`${baseUrl}/favorite-institute`, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            params: { page: parseInt(page), limit: parseInt(limit) }
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Toggle favorite (GET API)
export const toggleFavoriteInstituteService = async (instituteId) => {
    const token = localStorage.getItem("uuid");
    const response = await apiInstance.get(
        `${baseUrl}/favorite-institute/${instituteId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }
    );
    return response.data;
};

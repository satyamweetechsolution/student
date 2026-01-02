import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";

export const createAdmissionForm = async (payload) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.post(`${baseUrl}/application-form`, payload, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data;
};
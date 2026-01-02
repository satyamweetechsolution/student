import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";

export const createAdmissionField = async (payload) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.post(`${baseUrl}/application-field`, payload, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    console.log("hello createAdmission Field", response);

    return response.data;
};

export const getAllAdmissionField = async (admission_open_id = null) => {
    const token = localStorage.getItem("uuid");
    const params = {};

    if (admission_open_id) {
        params.admission_open_id = admission_open_id;
    }

    console.log("🔧 API Call Params (no pagination):", params);

    const response = await apiInstance.get(`${baseUrl}/application-field`, {
        params: params,
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    console.log("📦 API Response:", response.data);
    return response.data;
};

export const ApplicationFieldService = async (admissionOpenId) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.get(
        `${baseUrl}/application-field`,
        {
            params: { admission_open_id: admissionOpenId },
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
    );

    return response.data;
};
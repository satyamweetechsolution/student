import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";


export const createAdmissionOpen = async (payload) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.post(`${baseUrl}/admission-open`, payload, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data;
};

export const getAllAdmissionOpen = async (page = 1, limit = 10) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.get(`${baseUrl}/admission-open`, {
        params: {
            page,
            limit
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const getAdmissionOpenById = async (id) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.get(`${baseUrl}/admission-open/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const updateAdmissionOpen = async (id, payload) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.patch(`${baseUrl}/admission-open/${id}`, payload, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });

    return response.data;
};

export const deleteAdmissionOpen = async (id) => {
    const token = localStorage.getItem("uuid");

    const response = await apiInstance.delete(`${baseUrl}/admission-open/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};
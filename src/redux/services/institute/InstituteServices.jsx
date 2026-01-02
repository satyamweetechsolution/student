import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";


export const getAllInstitute = async () => {
  const token = localStorage.getItem("uuid");
  try {
    const response = await apiInstance.get(`${baseUrl}/institute`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getInstituteById = async (instituteId) => {
  const token = localStorage.getItem("uuid");

  const response = await apiInstance.get(
    `${baseUrl}/institute/${instituteId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Cache-Control': 'no-cache',
      'Content-Type': 'application/json'
    },
  }
  )
  return response.data;
}
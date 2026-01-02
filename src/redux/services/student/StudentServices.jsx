import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";

export const getAllStudents = async ({ page = 1, limit = 10 }) => {
    const token = localStorage.getItem("uuid");
    const response = await apiInstance.get(`${baseUrl}/student`, {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        params: { page, limit },
    });

    return response.data;
};

export const getStudentByFilter = async (filters = {}, { page = 1, limit = 10 } = {}) => {
  const token = localStorage.getItem("uuid");

  const response = await apiInstance.get(`${baseUrl}/student/filter`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    params: { ...filters, page, limit },
  });

  return response.data;
};

export const getStudentById = async (id) => {
  const token = localStorage.getItem("uuid");

  const response = await apiInstance.get(`${baseUrl}/student/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return response.data;
};

export const updateStudent = async (id, payload) => {
  const token = localStorage.getItem("uuid");

  const response = await apiInstance.patch(
    `${baseUrl}/student/${id}`,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};

export const deleteStudent = async (id, payload = {}) => {
  const token = localStorage.getItem("uuid");

  const response = await apiInstance.delete(
    `${baseUrl}/student/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      data: payload 
    }
  );

  return response.data;
};


import { baseUrl } from "@/apiurl/BaseUrl";
import { apiInstance } from "../ApiInstance";

export const getAllAppliedAdmissions = async (page = 1, limit = 10) => {
    const token = localStorage.getItem("uuid");
    const studentId = localStorage.getItem("student_id");

    const response = await apiInstance.get(`${baseUrl}/application-form`, {
        params: {
            page,
            limit,
            student_id: studentId
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

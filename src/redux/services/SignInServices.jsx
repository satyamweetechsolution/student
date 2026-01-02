import { baseUrl } from "@/apiurl/BaseUrl";
import axios from "axios";

export const sendOtpService = async (data) => {
  const response = await axios.post(`${baseUrl}/student/send-otp`, data, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("uuid") || ""}`,
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const loginService = async (data) => {
  const response = await axios.post(
    `${baseUrl}/student/login`,
    data,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
};
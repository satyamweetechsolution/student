
import { baseUrl } from "@/apiurl/BaseUrl";
import axios from "axios";

export const apiInstance = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    }
});

apiInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('uuid') || localStorage.removeItem("isLoggedIn") || localStorage.removeItem("user_name"); ;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
);

apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('uuid');
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("user_name"); // remove token on 401
            window.location.href = '/';   // redirect to login
        }
        return Promise.reject(error);
    }
);
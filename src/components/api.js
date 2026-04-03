import axios from "axios";

export const authAPI = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
    timeout: 4000,
    headers: { "Content-Type": "application/json" },
});

export const genericAPI = axios.create({
    baseURL: "http://localhost:3000/api",
});

authAPI.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // if (response.status >= 200 && response.status < 400) {
        //     toast.error("Caught Response Error: ", response.status, error);
        // }
        console.warn(error);
        return Promise.reject(error);
    },
);
genericAPI.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (response.status >= 200 && response.status < 400) {
            console.warn("Caught Response Error: ", response.status, error);
        }
    },
);

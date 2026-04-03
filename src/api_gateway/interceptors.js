import { api } from "./axiosInstance";

let store;

// This function will be called once in main.jsx/index.js
export const injectStore = (_store) => {
    store = _store;
};

api.interceptors.request.use(
    (config) => {
        config.headers["Content-Type"] = "application/json";
        return config;
    },
    (error) => Promise.reject(error),
);

api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || "Something went wrong";

        console.error("API Error:", message);

        if (error.response?.status === 401) {
            console.warn("Unauthorized - redirect to login");
            if (store) {
                // Import your action here
                // Note: To avoid another circular loop, you can dispatch
                // a plain object or use a dynamic import
                store.dispatch({ type: "auth/logout" });
            }
        }

        return Promise.reject(message);
    },
);

export default api;

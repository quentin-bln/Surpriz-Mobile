import api from '@/services/api';

interface LoginResponse {
    token: string;
    user?: any;
}

export const login = async (email: string, password: string) => {
    try {
        const response = await api.post<LoginResponse>('/login', {
            email: email,
            password: password
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        } else if (error.request) {
            throw new Error("Unable to reach the server. Check your connection or IP.");
        } else {
            throw new Error("An unexpected error occurred: " + error.message);
        }
    }
};

export const register = async (firstname: string, lastname: string, email: string, password: string) => {
    try {
        const response = await api.post<LoginResponse>('/register', {
           firstname: firstname,
           lastname: lastname,
           email: email,
           password: password
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Registration failed. Check your data."
            );
        } else if (error.request) {
            throw new Error("Unable to reach the server. Check your connection or IP.");
        } else {
            throw new Error("An unexpected error occurred: " + error.message);
        }
    }
}
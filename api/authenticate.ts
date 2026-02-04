import api from '@/services/api';
import * as SecureStore from 'expo-secure-store';

export const TOKEN_KEY = 'user_jwt_token';
export const USER_INFO_KEY = 'user_info';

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

export const setAuthToken = async (token: string) => {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
};

export const register = async (firstname: string, lastname: string, email: string, password: string, c_password: string) => {
    try {
        const response = await api.post<LoginResponse>('/register', {
           firstname: firstname,
           lastname: lastname,
           email: email,
           password: password,
           c_password: c_password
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
};
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL;
const TOKEN_KEY = 'user_jwt_token';

const api = axios.create({
    baseURL: API_URL,
    timeout: 5000,
    headers: {'Content-Type': 'application/json'}
});

interface LoginResponse {
    token: string;
    user?: any;
}

export const loginUser = async (email: string, pass: string) => {
    try {
        const response = await api.post<LoginResponse>('/login', {
            email: email,
            password: pass
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(
                error.response.data.message ||
                error.response.data.error ||
                "Erreur serveur"
            );
        } else if (error.request) {
            throw new Error("Impossible de joindre le serveur. Vérifiez votre connexion ou l'IP.");
        } else {
            throw new Error("Erreur inconnue : " + error.message);
        }
    }
};

export const setAuthToken = async (token: string) => {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
};
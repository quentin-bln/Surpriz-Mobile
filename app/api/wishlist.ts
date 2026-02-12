import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import {t} from '@/lang';

const API_URL = process.env.EXPO_PUBLIC_API_URL;
export const TOKEN_KEY = 'user_jwt_token';
export const USER_INFO_KEY = 'user_info';

const api = axios.create({
    baseURL: API_URL,
    headers: {'Content-Type': 'application/json'}
});

export const getCurrentUser = async () => {
    try {
        const jsonUser = await SecureStore.getItemAsync(USER_INFO_KEY);
        if (!jsonUser) return null;

        return JSON.parse(jsonUser);

    } catch (error) {
        console.log("Error user:", error);
        return null;
    }
};

export const getWishlists = async () => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    if (!token) throw new Error(t('response.not_authenticated'));

    const response = await api.get('/wishlist', {
        headers: {Authorization: `Bearer ${token}`}
    });

    return response.data.data;
};

export const getWishlistDetails = async (uuid: string) => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    const response = await api.get('/wishlist/' + uuid, {
        headers: {Authorization: `Bearer ${token}`}
    });

    return response.data.data;

};

export const createWishlist = async (data: any) => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    const response = await api.post('/wishlist', data, {
        headers: {Authorization: `Bearer ${token}`}
    });

    return response.data;
};

export const getWishlistTypes = async () => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    const response = await api.get('/type', {
        headers: {Authorization: `Bearer ${token}`}
    });

    return response.data.data;
};

export async function updateWishlist(uuid: string, data: any) {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    const response = await api.put(`/wishlist/${uuid}`, data, {
        headers: {Authorization: `Bearer ${token}`}
    });

    return response.data;
}

export async function inviteUserToWishlist(wishlistUuid: string, email: string) {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    const response = await api.post(`/wishlist/${wishlistUuid}/invitations`,
        {email: email},
        {headers: {Authorization: `Bearer ${token}`}}
    );
    return response.data;
}

export async function acceptInvitation(invitationUuid: string) {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);


    const response = await api.post(`/invitations/${invitationUuid}/accept`, {},
        {headers: {Authorization: `Bearer ${token}`}}
    );
    return response.data;
}
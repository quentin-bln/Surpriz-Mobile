import api from '@/services/api';
import * as SecureStore from 'expo-secure-store';
import { t } from '@/lang';


export interface GiftData {
    uuid?: string;
    name: string;
    description?: string;
    estimated_price?: number;
    url?: string;
    desire_level: number;
    image_path?: string;
    money_pot?: number;
    is_money_pot: boolean;
    wishlist_uuid: string;
}


export const index = async (uuid: string) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');

    if (!token) throw new Error(t('api.token_alert'));

    try {
        const response = await api.get(`/wishlist/${uuid}/gifts`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
     } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        }
    }
}

export const show = async (uuid: string) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');

    if (!token) throw new Error(t('api.token_alert'));

    try {
        const response = await api.get(`/gift/${uuid}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        }
    }
}

export const store = async (uuid: string, data: Partial<GiftData>) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');

    if (!token) throw new Error(t('api.token_alert'));

    try {
        const response = await api.post(`/gift/${uuid}` , data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        }
    }
}

export const update = async (uuid: string, data: Partial<GiftData>) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');

    if (!token) throw new Error(t('api.token_alert'));

    try {
        const response = await api.put(`/gift/${uuid}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        }
    }
}

export const destroy = async (uuid: string) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');

    if (!token) throw new Error(t('api.token_alert'));

    try {
        const response = await api.delete(`/gift/${uuid}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error: any) {
        if (error.response) {
            throw new Error(error.response.data.message || error.response.data.error || "Server error");
        }
    }
}
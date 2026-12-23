import { api } from "./api";

export const getRepo = async (user) => {
    const response = await api.get(`/users/${user}/repos`);
    return response.data; 
}

export const getLiked = async (user) => {
    const response = await api.get(`/users/${user}/starred`);
    return response.data;
}
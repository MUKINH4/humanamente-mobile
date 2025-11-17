import { User } from "../types/User";
import { decodeToken, getToken, saveToken } from "./storage";

const BASE_URL = 'http://192.168.5.12:8080';

const getUser = async (): Promise<User> => {
    const token = await getToken();
    if (!token) {
        throw new Error('No token found');
    }
    
    const userId = await decodeToken().then(data => data.id);
    const response = await fetch(`${BASE_URL}/users/${userId}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch user');
    }

    return response.json();
};

const deleteUser = async (): Promise<void> => {
    const token = await getToken();
    const userId = await decodeToken().then(data => data.id);
    await fetch(`${BASE_URL}/users/${userId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });
}

const updateUser = async (user: Omit<User, 'role'>): Promise<User> => {
    const token = await getToken();
    const userId = await decodeToken().then(data => data.id);
    const response = await fetch(`${BASE_URL}/users/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(user),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to update user' }));
        throw new Error(error.message || 'Failed to update user');
    }

    const data = await response.json();
    
    console.log(data.data.token.token)
    // Se o backend retornar um novo token (quando muda email, por exemplo)
    if (data.data.token.token) {
        await saveToken(data.data.token.token);
        return data;
    }

    return data;
};

export { getUser, deleteUser, updateUser };
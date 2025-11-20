import { Task } from "../types/Task";
import { getToken } from "./storage";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.5.23:8080";

const getTasks = async (): Promise<Task[]> => {
    const token = await getToken();

    const response = await fetch(`${BASE_URL}/tasks`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error('Failed to fetch tasks');
    }
    return response.json();
};

const getTaskById = async (id: number): Promise<Task>  => {
    const token = getToken();

    const response = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: "GET",
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) throw new Error('Failed to fetch task');

    return response.json();

};

export { getTasks, getTaskById };
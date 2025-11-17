import { Login, Register } from "../types/Auth";
import { saveToken } from "./storage";

const BASE_URL = 'http://192.168.5.12:8080';

export const register = async (user: Register) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });
    return response;
}

export const login = async (user: Login) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
    const data = await response.json();
    
    if (data.token) {
        await saveToken(data.token);
    }
    
    return response;
}
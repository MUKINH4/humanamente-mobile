import { createContext, PropsWithChildren, useEffect, useState } from "react";
import { Alert } from "react-native";
import * as authService from "../services/auth";
import { decodeToken, getToken, removeToken } from "../services/storage";
import { Login, Register } from "../types/Auth";

type AuthContextProps = {
    login: (user: Login) => Promise<void>;
    register: (user: Register) => Promise<boolean>;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
    isLoading: boolean;
};

export const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

export const AuthProvider = ({ children }: PropsWithChildren) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = await getToken();
            setIsAuthenticated(!!token);
        } catch (error) {
            console.error('Erro ao verificar autenticação:', error);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (user: Login) => {
        try {
            const response = await authService.login(user);
            console.log(response);
            if (!response.ok) {
                Alert.alert('Erro de Login', 'Credenciais inválidas. Por favor, tente novamente.');
                return;
            }
            setIsAuthenticated(true);
        } catch (error: any) {
            console.error('Erro ao fazer login:', error);
            Alert.alert('Credenciais inválidas', 'Por favor, verifique seu email e senha e tente novamente.');
            throw error;
        }
    };


    const checkTokenExpired = () => {
        const interval = setInterval(async () => {
            try {
                if (!isAuthenticated) {
                    return;
                }
                const decoded = await decodeToken();
                console.log('Decoded token:', decoded);
                if (decoded.exp) {
                    const currentTime = Math.floor(Date.now() / 1000);
                    if (decoded.exp < currentTime) {
                        clearInterval(interval);
                        await logout();
                        Alert.alert('Sessão Expirada', 'Sua sessão expirou. Por favor, faça login novamente.');
                        setIsAuthenticated(false);
                    }
                }
            } catch (error) {
                console.error('Erro ao verificar expiração do token:', error);
            }
        }, 120000); // Verifica a cada 120 segundos
        return interval;
    };

    useEffect(() => {
        const interval = checkTokenExpired();
        return () => clearInterval(interval);
    }, []);

    const register = async (user: Register) => {
        try {
            const response = await authService.register(user);
            if (!response.ok) {
                return false;
            }
            return true;
        } catch (error: any) {
            console.error('Erro ao registrar:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            await removeToken();
            setIsAuthenticated(false);
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ login, register, logout, isAuthenticated, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};



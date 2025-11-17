import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@auth_token';

export const saveToken = async (token: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
        console.error('Erro ao salvar token:', error);
        throw error;
    }
};

export const getToken = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (error) {
        console.error('Erro ao recuperar token:', error);
        return null;
    }
};


// TODO: Remover token quando expirar o tempo e fazer logout automático
export const removeToken = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (error) {
        console.error('Erro ao remover token:', error);
        throw error;
    }
};

export const decodeToken = async (): Promise<any | null> => {
    try {
        const token = await getToken();
        if (!token) return null;
        const payload = token.split('.')[1];
        const decodedPayload = atob(payload);
        return JSON.parse(decodedPayload);
    } catch (error) {
        console.error('Erro ao decodificar token:', error);
        return null;
    }
};
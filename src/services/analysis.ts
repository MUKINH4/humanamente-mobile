import { Analysis, NewAnalysis } from "../types/Analysis"
import { decodeToken, getToken } from "./storage";

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL || "http://192.168.5.23:8080";

const newAnalysis = async (analysis: NewAnalysis) => {
    const token = await getToken();
    
    const response = await fetch(`${BASE_URL}/job-analysis`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(analysis),
    });

    if (!response.ok) {
        throw new Error('Failed to create new analysis');
    }
    
    return response.json();
}

const getAnalyses = async (): Promise<Analysis[]> => {
    const token = await getToken();
    const userId = await decodeToken().then(data => data.id);
    
    const response = await fetch(`${BASE_URL}/analysis`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch analyses');
    }

    const data = await response.json();
    
    // Filtra apenas as análises do usuário logado
    const userAnalyses = data.content.filter((analysis: any) => analysis.user.id === userId);
    
    return userAnalyses;
}

const getAnalysisById = async (id: number): Promise<Analysis> => {
    const token = await getToken();
    const response = await fetch(`${BASE_URL}/analysis/${id}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });
    
    if (!response.ok) {
        throw new Error('Failed to fetch analysis');
    }
    const data = await response.json();
    return data;
}

const deleteAnalysis = async (id: number) => {
    const token = await getToken();
    const response = await fetch(`${BASE_URL}/analysis/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });
    
    return response.status;
}
    
export { newAnalysis, getAnalyses, getAnalysisById, deleteAnalysis };
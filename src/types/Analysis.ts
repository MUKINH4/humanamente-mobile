import { Task } from "./Task";

export type NewAnalysis = {
    jobTitle: string;
    jobDescription: string;
};

export type Analysis = NewAnalysis & {
    id: string;
    aiRecommendation: string, 
    analysisDate: Date,
    overallScore: number, 
    userId: string;
    tasks: Task[];
};
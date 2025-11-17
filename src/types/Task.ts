import { Analysis } from "./Analysis"
import { Recommendation } from "./Recommendation"

export type Task = {
    analysis: Analysis,
    classification: string,
    description: string,
    humanCoreScore: number,
    reason: string,
    recommendations: Recommendation[];
}
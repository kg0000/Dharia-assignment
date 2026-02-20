import type { StudentAttempt } from "../types/sqi.types.js";
export declare function computeSQI(student_id: string, attempts: StudentAttempt[]): {
    student_id: string;
    overall_sqi: number;
    topic_scores: {
        topic: any;
        sqi: number;
    }[];
    concept_scores: {
        topic: any;
        concept: any;
        sqi: number;
    }[];
    ranked_concepts_for_summary: {
        topic: any;
        concept: any;
        weight: number;
        reasons: any;
    }[];
    metadata: {
        diagnostic_prompt_version: string;
        computed_at: string;
        engine: string;
    };
};

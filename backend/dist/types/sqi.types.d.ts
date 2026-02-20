export type Importance = "A" | "B" | "C";
export type Difficulty = "E" | "M" | "H";
export type QuestionType = "Practical" | "Theory";
export interface StudentAttempt {
    student_id: string;
    topic: string;
    concept: string;
    importance: Importance;
    difficulty: Difficulty;
    type: QuestionType;
    correct: boolean;
    marks: number;
    neg_marks: number;
    time_spent_sec: number;
    expected_time_sec: number;
    marked_review: boolean;
    revisits: number;
}

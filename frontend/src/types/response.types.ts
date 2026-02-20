export interface SQIResult {
  normalizedResponses: string[];
  groups: string[][];
  scores: number[];
}

export interface SQIResponse {
  results: SQIResult;
  overall_sqi: number;
}

export interface StudentAttempt {
  topic: string;
  concept: string;
  importance: "A" | "B" | "C";
  difficulty: "E" | "M" | "H";
  type: "Theory" | "Practical";
  marks: number;
  neg_marks: number;
  correct: boolean;
  time_spent_sec: number;
  expected_time_sec: number;
  marked_review: boolean;
  revisits: number;
}
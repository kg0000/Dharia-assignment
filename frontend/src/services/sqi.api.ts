import type { SQIResponse } from "../types/response.types.ts";

export const calculateSQI = async (
  prompt: string,
  responses: string[]
): Promise<SQIResponse> => {
  const res = await fetch("http://localhost:5000/api/sqi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt, responses }),
  });

  if (!res.ok) {
    throw new Error("Failed to calculate SQI");
  }

  return res.json() as Promise<SQIResponse>;
};
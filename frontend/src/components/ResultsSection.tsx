import type { SQIResult } from "../types/response.types";

interface Props {
  result: SQIResult | null;
}

const ResultsSection = ({ result }: Props) => {
  if (!result) return null;

  return (
    <div>
      <h2>Results</h2>

      <h3>Normalized Responses</h3>
      <ul>
        {result.normalizedResponses.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>

      <h3>Groups</h3>
      <ul>
        {result.groups.map((group, i) => (
          <li key={i}>{group.join(", ")}</li>
        ))}
      </ul>

      <h3>Scores</h3>
      <ul>
        {result.scores.map((score, i) => (
          <li key={i}>{score}</li>
        ))}
      </ul>
    </div>
  );
};

export default ResultsSection;
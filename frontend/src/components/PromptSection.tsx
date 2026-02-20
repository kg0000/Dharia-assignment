interface Props {
  prompt: string;
  setPrompt: (v: string) => void;
}

export default function PromptSection({ prompt, setPrompt }: Props) {
  return (
    <div>
      <h3>Diagnostic Prompt</h3>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
    </div>
  );
}
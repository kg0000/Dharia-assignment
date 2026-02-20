import type { Dispatch, SetStateAction } from "react";

interface Props {
  setResponses: Dispatch<SetStateAction<string[]>>;
}

const UploadSection = ({ setResponses }: Props) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      setResponses(lines);
    };

    reader.readAsText(file);
  };

  return (
    <div>
      <h2>Upload Responses</h2>
      <input type="file" accept=".json" onChange={handleFileUpload} />
    </div>
  );
};

export default UploadSection;
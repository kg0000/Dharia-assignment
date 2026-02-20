import { useState } from "react";
import type { StudentAttempt } from "../types/student.types";
import type { SQIResponse } from "../types/response.types";


interface SQIRequest {
  student_id: string;
  attempts: StudentAttempt[];
}

const AdminConsole = () => {
  const [fileData, setFileData] = useState<SQIRequest | null>(null);
  const [result, setResult] = useState<SQIResponse | null>(null);
  const [diagnosticPrompt] = useState<string>("");
  const [rawJsonInput, setRawJsonInput] = useState<string>("");

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event: ProgressEvent<FileReader>) => {
      const text = event.target?.result;
      if (typeof text !== "string") return;

      try {
        const parsed: unknown = JSON.parse(text);

        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "student_id" in parsed &&
          "attempts" in parsed
        ) {
          setFileData(parsed as SQIRequest);
        } else {
          alert("Invalid SQI JSON structure");
        }
      } catch {
        alert("Invalid JSON file");
      }
    };

    reader.readAsText(file);
  };


  const handleCalculate = async () => {
 let payload = fileData;

 if (!payload && rawJsonInput) {
   try {
     const parsed: unknown = JSON.parse(rawJsonInput);

     if (
       typeof parsed === "object" &&
       parsed !== null &&
       "student_id" in parsed &&
       "attempts" in parsed
     ) {
       payload = parsed as SQIRequest;
     } else {
       alert("Invalid JSON structure");
       return;
     }
   } catch {
     alert("Invalid JSON format");
     return;
   }
 }

 if (!payload) {
   alert("Upload file OR paste JSON");
   return;
 }

    const res = await fetch("http://localhost:5000/compute-sqi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
   ...payload,
   diagnostic_prompt: diagnosticPrompt
 }),
    });
 
     if (!res.ok) {
   const text = await res.text();
    console.error("Server returned:", text);
    alert("Backend error. Check console.");
    return;
  }
    const data: SQIResponse = await res.json();
    setResult(data);
  };

  return (
    <div>
      <h1>Admin Console</h1>
        <textarea
  placeholder="Paste student attempt JSON here..."
  value={rawJsonInput}
  onChange={(e) => setRawJsonInput(e.target.value)}
  rows={8}
  style={{ width: "100%", marginBottom: "10px" }}
/>

      <input
        type="file"
        accept=".json"
        onChange={handleFileUpload}
      />

      <button onClick={handleCalculate}>
        Calculate SQI
      </button>

      {result && (
        <div>
          <h3>Overall SQI: {result.overall_sqi}</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default AdminConsole;
import React, { useState } from "react";

export default function AIAnalyzer() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e) => {
    setFile(e.target.files[0] ?? null);
    setAnalysis(null);
  };

  const analyze = () => {
    if (!file) return alert("Select a file (demo)");
    setLoading(true);
    // Demo: artificial delay + fake analysis
    setTimeout(() => {
      setLoading(false);
      setAnalysis({
        revenue: "$2.5M",
        ebitda: "$420K",
        notes: ["No red flags detected", "Top customer concentration 28%"],
      });
    }, 1000);
  };

  return (
    <div className="mt-4 p-4 bg-white rounded shadow">
      <h4 className="font-semibold text-brand mb-2">
        AI Document Analyzer (demo)
      </h4>
      <p className="text-gray-600 mb-2">
        Upload financials to get instant insights and flags.
      </p>

      <input type="file" onChange={handleUpload} />
      <div className="mt-3">
        <button
          className="btn bg-blue-500 text-white"
          onClick={analyze}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {analysis && (
        <div className="mt-4 p-3 bg-gray-50 rounded">
          <p>
            <strong>Revenue:</strong> {analysis.revenue}
          </p>
          <p>
            <strong>EBITDA:</strong> {analysis.ebitda}
          </p>
          <p>
            <strong>Notes:</strong>
          </p>
          <ul className="list-disc pl-6">
            {analysis.notes.map((n, i) => (
              <li key={i} className="text-gray-700">
                {n}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

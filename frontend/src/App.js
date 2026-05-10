import React, { useState } from "react";

function App() {

  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {

  try {

    let response;

    if (file) {

      const formData = new FormData();

      formData.append("file", file);

      response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

    } else {

      response = await fetch("http://127.0.0.1:8000/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text,
        }),
      });
    }

    const data = await response.json();

    setSummary(data.summary);

  } catch (error) {
    console.log(error);
    alert("Error while summarizing");
  }
};

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">

      <h1 className="text-4xl font-bold text-center text-green-400 mb-10">
        AI Text Summarizer
      </h1>

      <div className="max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">

        <textarea
          placeholder="Paste your text here..."
          className="w-full h-64 p-4 rounded-lg bg-gray-700 text-white outline-none"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <div className="mt-4 flex gap-4">

          <input
            type="file"
            accept=".txt"
            className="bg-white text-black p-2 rounded"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button
            onClick={handleSummarize}
            className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded font-semibold"
          >
            Summarize
          </button>

        </div>

        <div className="mt-8 bg-gray-700 p-4 rounded-lg">

          <h2 className="text-2xl font-semibold mb-3 text-green-300">
            Summary
          </h2>

          <p>
            {summary}
          </p>

        </div>

      </div>

    </div>
  );
}

export default App;
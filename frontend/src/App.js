import React, { useState } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [query, setQuery] = useState("");
  const [output, setOutput] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleAsk = async () => {
    if (!file || !query) {
      alert("Please upload a PDF file and type your question!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("query", query);

    try {
      setOutput("Thinking (Loading)...");
      
      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setOutput(data.response || data.output || "No answer found.");
    } catch (error) {
      console.error("Error:", error);
      setOutput("Error connecting to backend server!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>RAG PDF Chatbot</h1>
      
      <input type="file" accept=".pdf" onChange={handleFileChange} />
      <br /><br />
      
      <input 
        type="text" 
        placeholder="Ask your question..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "300px", height: "30px", padding: "5px" }} 
      />
      <br /><br />
      
      <button onClick={handleAsk} style={{ padding: "8px 20px", cursor: "pointer" }}>
        Ask
      </button>

      <div style={{ marginTop: "30px", maxWidth: "600px", margin: "30px auto", textAlign: "left", padding: "10px", border: "1px solid #ccc" }}>
        <strong>Output:</strong>
        <p>{output}</p>
      </div>
    </div>
  );
}

export default App;
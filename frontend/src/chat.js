import { useState } from "react";
import axios from "axios";

function Chat() {
  const [message, setMessage] = useState("");
  const [chatResponse, setChatResponse] = useState("");
    const [summaryResponse, setSummaryResponse] = useState("");
    
   

  const handleChat = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        message: message,
      });
      setChatResponse(res.data.response);
    } catch (err) {
      setChatResponse("Error connecting to AI backend");
    }
  };

  const handleSummarize = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/summarize", {
        message: message,
      });
      setSummaryResponse(res.data.response);
    } catch (err) {
      setSummaryResponse("Error connecting to AI backend");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Godwin`s AI Assistant</h2>

      <textarea
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message here..."
        style={styles.textarea}
      />

      <div style={styles.buttons}>
        <button onClick={handleChat} style={styles.button}>
          Chat
        </button>
        <button onClick={handleSummarize} style={styles.button}>
          Summarize
        </button>
      </div>

      <div style={styles.responseContainer}>
        {chatResponse && (
          <>
            <h3>Chat Response:</h3>
            <p>{chatResponse}</p>
          </>
        )}

        {summaryResponse && (
          <>
            <h3>Summary Response:</h3>
            <p>{summaryResponse}</p>
          </>
        )}
      </div>
    </div>
  );
}

// Simple inline CSS styling
const styles = {
  container: {
    maxWidth: "700px",
    margin: "2rem auto",
    padding: "2rem",
    border: "2px solid #4f46e5",
    borderRadius: "12px",
    backgroundColor: "#f3f4f6",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    color: "#4f46e5",
  },
  textarea: {
    width: "100%",
    padding: "0.5rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "1rem",
    resize: "vertical",
    fontSize: "1rem",
  },
  buttons: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    marginBottom: "1rem",
  },
  button: {
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#4f46e5",
    color: "white",
    fontWeight: "bold",
  },
  responseContainer: {
    marginTop: "1rem",
    backgroundColor: "#ffffff",
    padding: "1rem",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
};

export default Chat;

Getting Started with Groq AI & FastAPI in React – A Beginner’s Guide
1. Title & Objective
Technology Chosen:
Groq AI API integration with FastAPI and React
Why this technology:
I wanted to learn a generative AI API integration end-to-end.
FastAPI provides a modern, fast Python backend framework.
React allows building a user-friendly frontend.
Groq offers a free AI model similar to OpenAI for experimentation.
End Goal:
Create a beginner-friendly AI assistant web app with:
Chat feature powered by Groq AI
Text summarization powered by Groq AI
Simple, styled React interface
Scalable architecture for future extensions
2. Quick Summary of the Technology
Groq AI:
AI platform providing API access to large language models.
Can be used for chatbots, text summarization, question-answering, code generation, and more.
Real-world example: AI-powered customer support chatbots.
FastAPI:
Modern Python web framework for building APIs quickly.
Async-first and performance-focused.
Used in production apps like ML model endpoints.
React:
Frontend library for building interactive UIs.
Component-based, declarative, widely adopted in web apps.
Real-world example: Facebook, Airbnb interfaces.

3. System Requirements
OS: Ubuntu Linux (or Mac/Windows)
Tools/Editors Required:
VS Code (or any text editor)
Terminal / command line access
Packages:
Python ≥ 3.11 (we used 3.12 safely)
Node.js ≥ 18 (v22 recommended)
Pip packages: fastapi, uvicorn, groq, python-dotenv, pydantic
NPM packages: react, axios
4. Installation & Setup Instructions
4.1 Python Environment Setup
Bash
Copy code
# Update Ubuntu packages
sudo apt update

# Install Python 3.12 (or 3.11)
sudo apt install python3.12 python3.12-venv python3.12-dev

# Create project folder
mkdir ai-capstone && cd ai-capstone

# Create virtual environment
python3.12 -m venv venv
source venv/bin/activate

# Verify Python
python --version
4.2 Node.js Setup
Bash
Copy code
# Check Node.js version
node -v
npm -v

# If not installed, install latest Node.js
sudo apt install nodejs npm
4.3 Groq API Key Setup
Sign up at Groq Console�
Navigate to API Keys → Create new key → Copy key
Create .env file in project folder:
Env
Copy code
GROQ_API_KEY=your_key_here
4.4 Python Packages
Bash
Copy code
pip install fastapi uvicorn groq python-dotenv pydantic
4.5 FastAPI Backend Setup
main.py:
Python
Copy code
import os
from fastapi import FastAPI
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

# Load API key
load_dotenv()

app = FastAPI()

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Request structure
class ChatRequest(BaseModel):
    message: str

@app.get("/")
def root():
    return {"message": "AI Backend is running"}

@app.post("/chat")
def chat(request: ChatRequest):
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": request.message}],
    )
    return {"response": response.choices[0].message.content}

@app.post("/summarize")
def summarize(request: ChatRequest):
    prompt = f"Summarize this text in a simple way:\n{request.message}"
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
    )
    return {"response": response.choices[0].message.content}
Run backend:
Bash
Copy code
uvicorn main:app --reload
Access API docs at:
Copy code

http://127.0.0.1:8000/docs
4.6 React Frontend Setup
Bash
Copy code
# Create frontend
npx create-react-app@latest frontend
cd frontend

# Install Axios for HTTP requests
npm install axios

# Start React server
npm start
4.7 Chat + Summarize Component (Chat.js)
JavaScript
Copy code
import { useState } from "react";
import axios from "axios";

function Chat() {
  const [message, setMessage] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [summaryResponse, setSummaryResponse] = useState("");

  const handleChat = async (e) => {
    e.preventDefault();
    setChatResponse(""); setSummaryResponse("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", { message });
      setChatResponse(res.data.response);
    } catch { setChatResponse("Error connecting to AI backend"); }
  };

  const handleSummarize = async (e) => {
    e.preventDefault();
    setChatResponse(""); setSummaryResponse("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/summarize", { message });
      setSummaryResponse(res.data.response);
    } catch { setSummaryResponse("Error connecting to AI backend"); }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>AI Assistant</h2>
      <textarea rows="4" value={message} onChange={(e)=>setMessage(e.target.value)} style={styles.textarea} placeholder="Type your message..."/>
      <div style={styles.buttons}>
        <button onClick={handleChat} style={styles.button}>Chat</button>
        <button onClick={handleSummarize} style={styles.button}>Summarize</button>
      </div>
      <div style={styles.responseContainer}>
        {chatResponse && <><h3>Chat Response:</h3><p>{chatResponse}</p></>}
        {summaryResponse && <><h3>Summary Response:</h3><p>{summaryResponse}</p></>}
      </div>
    </div>
  );
}

const styles = { container:{ maxWidth:"700px",margin:"2rem auto",padding:"2rem",border:"2px solid #4f46e5",borderRadius:"12px",backgroundColor:"#f3f4f6",fontFamily:"Arial, sans-serif" }, heading:{ textAlign:"center",color:"#4f46e5" }, textarea:{ width:"100%",padding:"0.5rem",borderRadius:"8px",border:"1px solid #ccc",marginBottom:"1rem",resize:"vertical",fontSize:"1rem" }, buttons:{ display:"flex",gap:"1rem",justifyContent:"center",marginBottom:"1rem" }, button:{ padding:"0.5rem 1rem",borderRadius:"8px",border:"none",cursor:"pointer",backgroundColor:"#4f46e5",color:"white",fontWeight:"bold" }, responseContainer:{ marginTop:"1rem",backgroundColor:"#ffffff",padding:"1rem",borderRadius:"8px",border:"1px solid #ccc" } }

export default Chat;
4.8 Include Component in App
App.js:
JavaScript
Copy code
import Chat from "./Chat";
function App() { return <Chat />; }
export default App;
5. Minimal Working Example
What it does:
Sends user message to Groq AI via FastAPI backend
Returns AI chat or summary response
Displays it in React frontend
Expected Output Example:
User: “Explain AI simply”
Chat Response: “AI is a technology that allows computers to learn and make decisions like humans.”
Summary Response: “AI helps computers think like humans.”
6. AI Prompt Journal
Prompt Used
Curriculum Link
Response Summary
Reflection
“Explain AI in one simple sentence.”
Groq test script
AI gave a short, clear definition
Helped me validate API integration
“Give me a step-by-step guide to connect FastAPI to AI API.”
Backend setup
Detailed steps including env variables
Very helpful for scaffolding backend
“Summarize this text simply.”
Summarize endpoint
Generated concise summaries
Useful for prompt engineering practice
“How to build a React frontend to call FastAPI?”
Frontend setup
Showed component + axios example
Helped integrate frontend with backend
7. Common Issues & Fixes
Issue
Fix
CORS errors when frontend calls backend
Add fastapi.middleware.cors.CORSMiddleware and allow * origins
Python version too old
Upgrade to Python 3.11/3.12, use venv
Node.js version outdated
Install Node.js ≥ 18 using apt or npx setup
AI API key not loading
Ensure .env exists and load_dotenv() is called
Responses slow
Make sure model exists and network is stable
8. References
Groq Official Docs�
FastAPI Documentation�
React Documentation�
Axios Docs�
StackOverflow�
This Markdown can be converted to Word/PDF
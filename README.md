# AI Nexus

AI Nexus is a high-performance, full-stack AI streaming application. It features a Python (Flask) backend for intelligent AI processing and a modern React (Next.js) frontend for a seamless, real-time user experience.

## Architecture

This project implements a **Client-Server Architecture**.

- **Backend:** Flask API handling asynchronous streaming of AI responses from Google Gemini.
- **Frontend:** Next.js application managing UI state and rendering streaming data in real-time.

[Image of a client-server architecture diagram]

## Key Features

- **Real-time Streaming:** AI responses type out character-by-character, minimizing perceived latency.
- **High-Contrast UI:** Modern, accessible dark-themed interface using Tailwind CSS.
- **Robust Integration:** Decoupled services allowing for independent scaling of UI and AI logic.

## Setup Instructions

### Prerequisites

- Python 3.10+
- Node.js 18+

### Backend Setup

1. Navigate to the `backend/` folder.
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install flask flask-cors python-dotenv google-genai
   ```
4. Create a `.env` file in `backend/` and add your API key:
   ```env
   GOOGLE_API_KEY=your_actual_key_here
   ```

### Frontend Setup

1. Navigate to the `my-project/` folder.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Use the provided orchestrator script from the root:

```bash
chmod +x run.sh
./run.sh
```
# new-portfolio2026
# new-portfolio2026
# new-portfolio2026
# new-portfolio2026

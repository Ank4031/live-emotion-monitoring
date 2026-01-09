# Video Stream and AI - Architecture & Setup Guide

## 🏗️ Project Architecture

This is a **three-tier full-stack application** that streams video frames from a React frontend through a Node.js backend to a Python AI/ML server for real-time analysis.

```
┌─────────────────────────────────────────────────────────────────┐
│                       FRONTEND (React + Vite)                   │
│  • Video capture via webcam                                     │
│  • Real-time video stream display                               │
│  • Display ML analysis results (emotions, gaze, face mesh)      │
│  • WebSocket connection to Node.js backend                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                  WebSocket Connection
                  (ws://localhost:3000)
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                    │
│  • Express server (port 3000)                                   │
│  • Relay WebSocket connections between Frontend & Python        │
│  • Handle frame routing and result distribution                 │
│  • CORS enabled for frontend communication                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                  WebSocket Connection
                  (ws://localhost:8765)
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│              PYTHON SERVER (AI/ML Processing)                   │
│  • WebSocket server (port 8765)                                 │
│  • MediaPipe face detection & landmarks                         │
│  • OpenCV frame processing                                      │
│  • Real-time emotion detection                                  │
│  • Gaze direction analysis                                      │
│  • Returns ML results as JSON                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### 1. **Frontend → Backend → Python Server** (Video Frame)
```
User starts video capture in React
    ↓
Webcam frame captured (binary data)
    ↓
Frame sent via WebSocket to Backend (ws://localhost:3000)
    ↓
Backend receives frame from React client
    ↓
Backend forwards frame to Python server (ws://localhost:8765)
```

### 2. **Python Server Processing**
```
Python server receives frame
    ↓
MediaPipe analyzes face mesh & landmarks
    ↓
Emotion detection module processes frame
    ↓
Gaze direction analysis
    ↓
Results compiled as JSON object
    ↓
Results sent back to Backend via WebSocket
```

### 3. **Backend → Frontend** (ML Results)
```
Backend receives JSON results from Python server
    ↓
Backend forwards results to React client via WebSocket
    ↓
Frontend displays:
    • Face mesh visualization
    • Emotion labels & confidence
    • Gaze direction vector
    • Live video feed with annotations
```

## 🔌 WebSocket Flow Diagram

```
┌──────────────┐                    ┌──────────────┐                    ┌──────────────┐
│   FRONTEND   │                    │   BACKEND    │                    │   PYTHON     │
│   (React)    │                    │  (Node.js)   │                    │  (ML Server) │
└──────────────┘                    └──────────────┘                    └──────────────┘
       │                                   │                                   │
       │ 1. Connect WS                     │                                   │
       ├──────────────────────────────────→│                                   │
       │                                   │ 2. Connect to Python              │
       │                                   ├──────────────────────────────────→│
       │                                   │                                   │
       │ 3. Send video frame (binary)      │                                   │
       ├──────────────────────────────────→│ 4. Forward frame                  │
       │                                   ├──────────────────────────────────→│
       │                                   │                                   │
       │                                   │ 5. Process with MediaPipe/CV2     │
       │                                   │    - Face detection               │
       │                                   │    - Emotion analysis             │
       │                                   │    - Gaze direction               │
       │                                   │                                   │
       │                                   │ 6. Send results (JSON)            │
       │                                   │←──────────────────────────────────┤
       │                                   │                                   │
       │ 7. Receive ML results             │                                   │
       │←──────────────────────────────────┤                                   │
       │                                   │                                   │
       │ 8. Display on screen              │                                   │
       │    (canvas/video overlay)         │                                   │
       │                                   │                                   │
       └───────────────────────────────────┴───────────────────────────────────┘
```

## 📋 System Requirements

### Frontend
- **Runtime**: Node.js 18.x or higher
- **Package Manager**: npm or yarn
- **Browser Support**: Modern browsers with WebRTC support

### Backend
- **Runtime**: Node.js 18.x or higher
- **Package Manager**: npm

### Python Server
- **Python**: 3.12.x or higher
- **Package Manager**: uv (recommended) or pip
- **GPU Support**: Optional (for faster processing)

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js & npm installed
- Python 3.12+ installed
- Git installed

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "B tech/self projects/video stream and Ai"
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

**Dependencies:**
- `react@^19.2.0` - UI framework
- `react-dom@^19.2.0` - React DOM rendering
- `tailwindcss@^4.1.18` - Styling
- `@tailwindcss/vite@^4.1.18` - Tailwind Vite integration
- `vite@^7.2.4` - Build tool

**Available Scripts:**
- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

---

### 3. Backend Setup

```bash
cd backend
npm install
npm run dev
```

**Dependencies:**
- `express@^5.2.1` - Web framework
- `cors@^2.8.5` - CORS middleware
- `ws@^8.19.0` - WebSocket server
- `websocket@^1.0.35` - Additional WebSocket support
- `nodemon@^3.1.11` - Auto-reload development server

**Key Features:**
- Runs on port 3000
- CORS enabled for frontend
- WebSocket endpoint for client connections
- Relay service to Python ML server (port 8765)

**File Structure:**
```
backend/src/
├── app.js           # Express app initialization
├── server.js        # WebSocket server setup
└── pyhton_client.js # Python server communication
```

---

### 4. Python Server Setup

**Option A: Using uv (Recommended)**
```bash
cd python_server
uv venv
.\venv\Scripts\Activate.ps1  # Windows PowerShell
source venv/bin/activate      # Unix/Mac

uv sync
uv run main.py
```

**Option B: Using pip & venv**
```bash
cd python_server
python -m venv venv
.\venv\Scripts\Activate.ps1  # Windows PowerShell
source venv/bin/activate      # Unix/Mac

pip install -r requirements.txt
python main.py
```

**Python Dependencies:**
- `websockets>=15.0.1` - WebSocket client/server
- `mediapipe>=0.10.31` - Face detection & landmarks
- `numpy>=2.4.0` - Numerical computing
- `opencv-python>=4.11.0.86` - Image processing

**Python Modules:**
```
python_server/
├── main.py       # WebSocket server & message handler
├── vision.py     # MediaPipe face mesh & landmark detection
├── emotion.py    # Emotion detection module
├── gaze.py       # Gaze direction analysis
└── server.py     # (Optional) Alternative server setup
```

---

## 🔧 Configuration

### Backend WebSocket Settings
**File:** `backend/src/pyhton_client.js`
```javascript
pythonSocket = new WebSocket("ws://localhost:8765"); // Python server URL
```

### Frontend WebSocket Settings
Configure in your React component:
```javascript
const socket = new WebSocket("ws://localhost:3000"); // Backend URL
```

### Python Server Settings
**File:** `python_server/main.py`
```python
async def main():
    async with websockets.serve(handler, "0.0.0.0", 8765):
        print("Python ML server running on port 8765")
```

---

## 📝 Usage

### Start All Services

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
# Runs at http://localhost:5173
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Runs at http://localhost:3000
```

**Terminal 3 - Python Server:**
```bash
cd python_server
uv run main.py
# Runs at ws://localhost:8765
```

### Access the Application
1. Open browser to `http://localhost:5173`
2. Allow webcam access when prompted
3. Start video capture
4. Watch real-time ML analysis (face detection, emotions, gaze)

---

## 🔄 Message Format

### Frontend → Backend (Video Frame)
**Binary format:** Raw video frame bytes

### Backend → Python (Video Frame)
**Binary format:** Raw video frame bytes

### Python → Backend (ML Results)
```json
{
  "faces": [
    {
      "landmarks": [[x1, y1], [x2, y2], ...],
      "face_rect": [x, y, width, height],
      "confidence": 0.95
    }
  ],
  "emotions": [
    {
      "emotion": "happy",
      "confidence": 0.87
    }
  ],
  "gaze": {
    "direction": [x, y, z],
    "estimated_distance": 0.5
  }
}
```

### Backend → Frontend (ML Results)
Same JSON format as Python output

---

## 🐛 Troubleshooting

### "Cannot find module 'mediapipe'"
```bash
cd python_server
uv pip install mediapipe
```

### "WebSocket connection refused"
- Ensure all three services are running
- Check firewall settings
- Verify port 3000 and 8765 are not in use

### "Access denied" error (Windows Store Python)
Use a virtual environment:
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### Frontend not connecting to Backend
- Check CORS is enabled in `backend/src/app.js`
- Verify WebSocket URL in frontend component
- Check browser DevTools console for errors

---

## 📦 Project Dependencies Summary

| Component | Key Dependencies |
|-----------|------------------|
| **Frontend** | React, Vite, Tailwind CSS |
| **Backend** | Express, WebSocket (ws), CORS |
| **Python** | MediaPipe, OpenCV, NumPy, websockets |

---

## 🎯 Features

- ✅ Real-time video streaming via WebSocket
- ✅ Face detection using MediaPipe
- ✅ Emotion recognition
- ✅ Gaze direction tracking
- ✅ Low-latency processing
- ✅ Cross-origin communication (CORS)
- ✅ Responsive UI with Tailwind CSS

---

## 📄 License
ISC

---

## 📞 Support
For issues or questions, refer to the individual module READMEs or check the troubleshooting section above.

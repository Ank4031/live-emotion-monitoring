import WebSocket from "ws";

let pythonSocket = null;
let pythonMessageHandler = null;

export function connectToPython() {
  pythonSocket = new WebSocket("ws://localhost:8765");

  pythonSocket.on("open", () => {
    console.log("Connected to Python ML server");
  });

  pythonSocket.on("message", (data) => {
    const parsed = JSON.parse(data);
    console.log("ML Result:", parsed);

    if (pythonMessageHandler) {
      pythonMessageHandler(parsed);
    }
  });

  pythonSocket.on("close", () => {
    console.log("Python ML server disconnected");
  });
}

export function sendFrameToPython(frame) {
  if (pythonSocket && pythonSocket.readyState === WebSocket.OPEN) {
    pythonSocket.send(frame);
  }
}

export function onPythonMessage(callback) {
  pythonMessageHandler = callback;
}

import { WebSocketServer } from "ws";
import {
  connectToPython,
  sendFrameToPython,
  onPythonMessage
} from "./python_client.js";

export default function websocket(server) {
  const wss = new WebSocketServer({ server });
  const clients = new Set(); // store React clients

  // Connect Node → Python ONCE
  connectToPython();

  // When Python sends data → forward to React
  onPythonMessage((data) => {
    for (const client of clients) {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify(data));
      }
    }
  });

  wss.on("connection", (ws) => {
    console.log("React client connected");
    clients.add(ws);

    ws.on("message", (frame) => {
      console.log("Frame received:", frame.length);
      sendFrameToPython(frame);
    });

    ws.on("close", () => {
      console.log("React client disconnected");
      clients.delete(ws);
    });
  });
}

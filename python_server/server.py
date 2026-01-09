import asyncio
import websockets
import json
from vision import analyze_frame

async def handler(websocket):
    print("Node.js connected to Python ML server")

    async for frame_bytes in websocket:
        try:
            result = analyze_frame(frame_bytes)
            await websocket.send(json.dumps(result))
        except Exception as e:
            await websocket.send(json.dumps({"error": str(e)}))

async def main():
    async with websockets.serve(handler, "0.0.0.0", 8765):
        print("Python ML server running on port 8765")
        await asyncio.Future()  # run forever

asyncio.run(main())

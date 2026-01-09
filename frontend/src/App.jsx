import { useRef, useEffect, useState } from "react"

export default function App() {
  const videoRef = useRef(null)
  const wsRef = useRef(null)
  const intervalRef = useRef(null)
  const streamRef = useRef(null)

  const [cameraOn, setCameraOn] = useState(false)
  const [emotionData, setEmotionData] = useState({
    status: "idle",
    gaze: "-",
    confusion: false,
  })

  // Start webcam
  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      streamRef.current = stream
      videoRef.current.srcObject = stream
      setCameraOn(true)
    } catch (err) {
      console.error("Camera access denied:", err)
    }
  }

  // Stop webcam
  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    clearInterval(intervalRef.current)
    setCameraOn(false)

    setEmotionData({
      status: "idle",
      gaze: "-",
      confusion: false,
    })
  }

  // Send frame
  function sendFrame() {
    if (!videoRef.current || videoRef.current.readyState !== 4) return

    const canvas = document.createElement("canvas")
    canvas.width = 320
    canvas.height = 240

    const ctx = canvas.getContext("2d")
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)

    canvas.toBlob((blob) => {
      if (!blob) return
      const reader = new FileReader()
      reader.onloadend = () => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
          wsRef.current.send(reader.result)
        }
      }
      reader.readAsArrayBuffer(blob)
    }, "image/jpeg", 0.7)
  }

  // WebSocket setup
  useEffect(() => {
    wsRef.current = new WebSocket("ws://localhost:3000")

    wsRef.current.onmessage = (message) => {
      try {
        const data = JSON.parse(message.data)
        if (cameraOn) setEmotionData(data)
      } catch {}
    }

    return () => {
      wsRef.current?.close()
      clearInterval(intervalRef.current)
    }
  }, [cameraOn])

  // Start frame loop when camera starts
  useEffect(() => {
    if (cameraOn) {
      intervalRef.current = setInterval(sendFrame, 300)
    }
  }, [cameraOn])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">

      <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-[420px] text-center">

        <h1 className="text-2xl font-bold mb-6">
          🎥 AI Emotion Detection
        </h1>

        {/* Video Box */}
        <div className="relative w-[320px] h-[240px] mx-auto rounded-xl overflow-hidden border-2 border-blue-500">

          {!cameraOn && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 z-10">
              <button
                onClick={startCamera}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
              >
                Start Camera
              </button>
            </div>
          )}

          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />

          {cameraOn && (
            <div className="absolute inset-4 border-2 border-green-400 rounded-lg pointer-events-none" />
          )}
        </div>

        {/* Stop Button */}
        {cameraOn && (
          <button
            onClick={stopCamera}
            className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition"
          >
            Stop Camera
          </button>
        )}

        {/* Emotion Panel */}
        {cameraOn && (
          <div className="mt-6 space-y-3 text-sm">

            <div className="flex justify-center gap-3">
              <span className="text-gray-400">Status:</span>
              <span className="font-semibold text-blue-400">
                {emotionData.status}
              </span>
            </div>

            <div className="flex justify-center gap-3">
              <span className="text-gray-400">Gaze:</span>
              <span className="font-semibold text-yellow-400">
                {emotionData.gaze}
              </span>
            </div>

            <div className="flex justify-center gap-3">
              <span className="text-gray-400">Confusion:</span>
              <span
                className={`font-semibold ${
                  emotionData.confusion ? "text-red-400" : "text-green-400"
                }`}
              >
                {emotionData.confusion ? "Yes" : "No"}
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  )
}

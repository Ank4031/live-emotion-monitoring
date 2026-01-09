import cv2
import numpy as np
import mediapipe as mp
from gaze import get_gaze_direction
from emotion import detect_emotion

mp_face = mp.solutions.face_mesh
face_mesh = mp_face.FaceMesh(
    static_image_mode=False,
    max_num_faces=2,
    refine_landmarks=True
)

def analyze_frame(frame_bytes):
    # Convert bytes → OpenCV image
    np_arr = np.frombuffer(frame_bytes, np.uint8)
    frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    if frame is None:
        return {"error": "Invalid frame"}

    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    result = face_mesh.process(rgb)

    # No face detected
    if not result.multi_face_landmarks:
        return {"status": "proctor_alert", "reason": "No face detected"}

    # Multiple faces detected
    if len(result.multi_face_landmarks) > 1:
        return {"status": "proctor_alert", "reason": "Multiple faces detected"}

    # Single face detected
    landmarks = result.multi_face_landmarks[0]

    gaze = get_gaze_direction(landmarks, frame.shape)
    emotion = detect_emotion(landmarks)

    return {
        "status": emotion,           # focused / happy / confused
        "gaze": gaze,
        "confusion": emotion == "confused"
    }

def detect_emotion(landmarks):
    """
    Returns one of:
    'focused', 'happy', 'confused'
    """

    # --------------------
    # Confused Detection: Brow furrow
    # --------------------
    left_brow = landmarks.landmark[65]
    right_brow = landmarks.landmark[295]

    left_eye = landmarks.landmark[159]
    right_eye = landmarks.landmark[386]

    brow_eye_dist_left = abs(left_brow.y - left_eye.y)
    brow_eye_dist_right = abs(right_brow.y - right_eye.y)
    avg_brow_eye_dist = (brow_eye_dist_left + brow_eye_dist_right) / 2

    is_confused = avg_brow_eye_dist < 0.015

    # --------------------
    # Happy / Excited Detection: Smile
    # --------------------
    left_mouth = landmarks.landmark[61]
    right_mouth = landmarks.landmark[291]
    upper_lip = landmarks.landmark[13]
    lower_lip = landmarks.landmark[14]

    smile_width = abs(right_mouth.x - left_mouth.x)
    mouth_open = abs(upper_lip.y - lower_lip.y)

    is_happy = smile_width > 0.35 and mouth_open > 0.02

    # --------------------
    # Decide Emotion
    # --------------------
    if is_confused:
        return "confused"
    elif is_happy:
        return "happy"
    else:
        return "focused"

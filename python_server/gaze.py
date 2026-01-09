def get_gaze_direction(landmarks, frame_shape):
    """
    Approximate gaze direction using nose position.
    Returns one of: 'left', 'right', 'up', 'down', 'center'
    """
    h, w, _ = frame_shape

    # Nose tip landmark
    nose = landmarks.landmark[1]

    nose_x = nose.x * w
    nose_y = nose.y * h

    center_x = w / 2
    center_y = h / 2

    dx = nose_x - center_x
    dy = nose_y - center_y

    threshold = 20  # pixels deviation

    if abs(dx) < threshold and abs(dy) < threshold:
        return "center"
    elif abs(dx) > abs(dy):
        return "right" if dx > 0 else "left"
    else:
        return "down" if dy > 0 else "up"

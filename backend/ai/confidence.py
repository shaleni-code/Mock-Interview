def calculate(
    eye,
    emotion,
    head,
    blink
):

    score = 100


    # Eye contact score
    score -= (100 - eye) * 0.30


    # Head position
    if head != "CENTER":
        score -= 12


    # Blink penalty
    if blink:
        score -= 4


    # Emotion penalty
    if emotion == "fear":
        score -= 10

    elif emotion == "sad":
        score -= 8

    elif emotion == "angry":
        score -= 12

    elif emotion == "happy":
        score += 3


    # Limit score
    score = max(score, 0)
    score = min(score, 100)


    return round(score)


import math

LEFT_IRIS = [474,475,476,477]
RIGHT_IRIS = [469,470,471,472]

LEFT_EYE = [33,133]
RIGHT_EYE = [362,263]

def distance(a,b):
    return math.sqrt(
        (a.x-b.x)**2 +
        (a.y-b.y)**2
    )

def eye_contact(face):

    left_center = face.landmark[475]
    right_center = face.landmark[470]

    left_outer = face.landmark[33]
    left_inner = face.landmark[133]

    right_outer = face.landmark[362]
    right_inner = face.landmark[263]

    left_ratio = distance(
        left_outer,
        left_center
    ) / distance(
        left_outer,
        left_inner
    )

    right_ratio = distance(
        right_outer,
        right_center
    ) / distance(
        right_outer,
        right_inner
    )

    score = 100

    if left_ratio < .35:
        score -= 20

    if left_ratio > .65:
        score -= 20

    if right_ratio < .35:
        score -= 20

    if right_ratio > .65:
        score -= 20

    return max(score,0)


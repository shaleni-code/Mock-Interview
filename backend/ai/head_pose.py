def head_pose(face):

    nose = face.landmark[1]

    left = face.landmark[234]

    right = face.landmark[454]

    center = (left.x + right.x)/2

    diff = nose.x-center

    if diff > .08:

        return "RIGHT"

    if diff < -.08:

        return "LEFT"

    return "CENTER"


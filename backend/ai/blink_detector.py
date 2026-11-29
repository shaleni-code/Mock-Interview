import math

LEFT = [159,145]

RIGHT = [386,374]

def dist(a,b):

    return math.sqrt(

        (a.x-b.x)**2 +

        (a.y-b.y)**2

    )

def blink(face):

    left = dist(

        face.landmark[159],

        face.landmark[145]

    )

    right = dist(

        face.landmark[386],

        face.landmark[374]

    )

    ear = (left+right)/2

    if ear < .015:

        return True

    return False


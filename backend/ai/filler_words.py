FILLERS = [

    "um",

    "uh",

    "actually",

    "basically",

    "like",

    "you know",

    "sort of"

]

def detect(text):

    total = 0

    found = []

    lower = text.lower()

    for word in FILLERS:

        c = lower.count(word)

        if c:

            total += c

            found.append(word)

    return total, found


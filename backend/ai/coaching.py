def tips(

    grammar,

    wpm,

    fillers

):

    advice = []

    if grammar < 80:

        advice.append(

            "Improve grammar."

        )

    if wpm < 90:

        advice.append(

            "Speak slightly faster."

        )

    if wpm > 170:

        advice.append(

            "Slow down."

        )

    if fillers > 3:

        advice.append(

            "Avoid filler words."

        )

    if not advice:

        advice.append(

            "Excellent communication."

        )

    return advice


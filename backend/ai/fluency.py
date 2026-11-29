def words_per_minute(

    text,

    seconds

):

    words = len(

        text.split()

    )

    if seconds == 0:

        return 0

    return round(

        words /

        (seconds/60)

    )


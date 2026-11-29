import language_tool_python

tool = language_tool_python.LanguageTool(

    "en-US"

)

def grammar_score(text):

    matches = tool.check(text)

    mistakes = len(matches)

    words = max(len(text.split()),1)

    score = max(

        100 - (mistakes/words)*100,

        0

    )

    return round(score)


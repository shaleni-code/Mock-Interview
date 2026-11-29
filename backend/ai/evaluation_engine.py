import json

from backend.ai.prompt_builder import build

from backend.ai.gemini import ask_gemini

def evaluate(interview):

    prompt = build(interview)

    response = ask_gemini(prompt)

    return json.loads(response)


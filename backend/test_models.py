from google import genai
from backend.config import Config

client = genai.Client(
    api_key=Config.GEMINI_API_KEY
)

print("=" * 60)
print("AVAILABLE MODELS")
print("=" * 60)

try:
    for model in client.models.list():
        print(model.name)
except Exception as e:
    print("ERROR:", e)


from backend.services.gemini_service import GeminiService


gemini = GeminiService()


questions = gemini.generate_questions(
    "Python Developer",
    "Fresher",
    "Medium",
    5
)


print(questions)


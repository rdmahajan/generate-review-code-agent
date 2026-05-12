from dotenv import load_dotenv
import os

load_dotenv()
openai_key = os.getenv("OPENAI_KEY")

if not openai_key:
    raise ValueError("OPENAI_KEY not found in environment variables. Please set it in the .env file.")

code_generation_model = "gpt-4.1-mini"
code_review_model = "gpt-4.1-mini"

Temperature = 0.2                            # Controls the randomness of the output. values make it more creative.
max_tokens = 4000                            # limits maximum response size
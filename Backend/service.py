from openai import OpenAI
from config import openai_key

client = OpenAI(api_key=openai_key)

class OpenAIService:
    @staticmethod

    def generate_response(messages, model, temperature, max_tokens):
        try:
          response = client.chat.completions.create(
              model=model,
              messages=messages,
              temperature=temperature,
              max_tokens=max_tokens,
          )
          res =  response.choices[0].message.content

          if not res:
              raise ValueError("Generated code is empty")
          
          return res
        
        except Exception as e:
            raise RuntimeError(f"Error generating response: {str(e)}")
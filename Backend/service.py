# this file handle openai communication

from openai import OpenAI
from config import openai_key

client = OpenAI(api_key=openai_key)                    # this object used to called AI models.

class OpenAIService:
    @staticmethod                                                        # no need to called object instance, method can be called directly.

    def generate_response(messages, model, temperature, max_tokens):
        try:
          response = client.chat.completions.create(                       # sends request to openai API.
              model=model,
              messages=messages,
              temperature=temperature,
              max_tokens=max_tokens,
          )
          res =  response.choices[0].message.content                       # extract AI generated text

          if not res:
              raise ValueError("Generated code is empty")
          
          return res
        
        except Exception as e:
            raise RuntimeError(f"Error generating response: {str(e)}")
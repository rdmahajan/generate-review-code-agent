from config import (
  code_generation_model, 
  code_review_model,
  Temperature,
  max_tokens,
)

from service import OpenAIService

from prompts import (
    CODE_GENERATION_PROMPT,
    CODE_REVIEW_PROMPT,
)

from utils import clean_code_output


class CodeAgent:
    def __init__(self):
        self.code_generation_model = code_generation_model
        self.code_review_model = code_review_model

    def generate_code(self, task: str):
      if not task.strip():
          raise ValueError("Task description cannot be empty.")
      
      prompt = CODE_GENERATION_PROMPT.format(task=task)

      messages = [
          {
              "role": "system", 
              "content": "You are a professional software engineer "
          },
          {
              "role": "user", 
              "content": prompt
          }
        ]
       
      res = OpenAIService.generate_response(
            messages=messages,
            model=code_generation_model,
            temperature=Temperature,
            max_tokens=max_tokens,
        )
      
      return clean_code_output(res)
    
    def review_code(self, code: str):
        if not code.strip():
            raise ValueError("Code to review cannot be empty.")
        
        prompt = CODE_REVIEW_PROMPT.format(code=code)

        messages = [
            {
                "role": "system", 
                "content": "You are a expert code reviewer "
            },
            {
                "role": "user", 
                "content": prompt
            }
        ]

        return OpenAIService.generate_response(
            messages=messages,
            model=code_review_model,
            temperature=Temperature,
            max_tokens=max_tokens,
        )
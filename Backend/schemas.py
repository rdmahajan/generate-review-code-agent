from pydantic import BaseModel, Field

class TaskRequest(BaseModel):                               # creates request schema for code generation.
    task: str = Field(..., min_length=1)                    # task must be string & "..." it's required field.

class CodeRequest(BaseModel):                              # creates request schema for code review.
    code: str = Field(..., min_length=1)



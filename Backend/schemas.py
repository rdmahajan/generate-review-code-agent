from pydantic import BaseModel, Field

class TaskRequest(BaseModel):
    task: str = Field(..., min_length=1)

class CodeRequest(BaseModel):
    code: str = Field(..., min_length=1)



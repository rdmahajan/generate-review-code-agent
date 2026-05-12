from fastapi import APIRouter, HTTPException                          # create route groups.

from schemas import (
    TaskRequest,
    CodeRequest
)

from agent import CodeAgent

router = APIRouter(prefix="/api", tags=["AI code Assistant"])            # all endpoints start with api.
agent = CodeAgent()

@router.post("/generate-code")
def generate_code(request: TaskRequest):                                # FastAPi validate incoming API automatically.
    try:
        res = agent.generate_code(request.task)                         # gets task text from request body.
        return {
             "success": True,
             "generated_code": res
             }
    
    except ValueError as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/review-code")
def review_code(request: CodeRequest):
        try:
            review = agent.review_code(request.code)
            return {
                "success": True,
                "review": review
            }
        
        except ValueError as e:
            raise HTTPException(status_code=500, detail=str(e))
  
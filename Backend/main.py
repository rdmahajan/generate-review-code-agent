from fastapi import FastAPI
from routes import router
from fastapi.middleware.cors import CORSMiddleware                          # allows FE & BE communication.

# FastAPI app object.
app = FastAPI(
  title="AI Code Assistant API",
  description="An API for generating and reviewing code using AI",
  version="1.0.0"
  )

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,                    # allows cookies, authorization headers, etc.
    allow_methods=["*"],                       # allows all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],                       # allows all headers (Content-Type, Authorization, etc.)
)

app.include_router(router)                     # add all routes.

@app.get("/")
def home():
    return {"message": "Welcome to the AI Code Assistant API"}
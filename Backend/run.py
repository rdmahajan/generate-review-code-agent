import uvicorn                              # runs FastAPI app.

if __name__ == "__main__":                                               # checks whether file is run directly.
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
import re                                              # Python regular expression model, used for text cleaning

def clean_code_output(code: str) -> str:
    if not code:
        return ""
    
    res = re.sub(r"```python", "", code)                 # Remove markdown code block indicators
    res = re.sub(r"```", "", res)                        # remove closing triple backticks

    return res.strip()                                   # remove extra spaces and newlines

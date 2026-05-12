import re

def clean_code_output(code: str) -> str:
    if not code:
        return ""
    
    res = re.sub(r"```python", "", code)
    res = re.sub(r"```", "", res)

    return res.strip()
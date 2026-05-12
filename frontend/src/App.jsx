import "./App.css";
import { useState, useEffect } from "react";

const API_BASE = "http://127.0.0.1:8000";

const TABS = [
  { id: "generate", label: "Generate code", icon: "✦" },
  { id: "review", label: "Review code", icon: "◈" },
];

function AnimatedDots() {
  return (
    <span className="dots">
      <span>.</span>
      <span>.</span>
      <span>.</span>
    </span>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <button className="copy-btn" onClick={copy} title="Copy to clipboard">
      {copied ? (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}

      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function CodeBlock({ code, language = "python" }) {
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="lang-badge">{language}</span>
        <CopyButton text={code} />
      </div>

      <pre className="code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function ReviewSection({ content }) {
  const sections = [];
  const lines = content.split("\n");

  let current = null;

  lines.forEach((line) => {
    const match = line.match(/^(\d+)\.\s+(.+)/);

    if (match) {
      if (current) {
        sections.push(current);
      }

      current = {
        title: match[2],
        lines: [],
      };
    } else if (current) {
      current.lines.push(line);
    } else {
      sections.push({
        title: null,
        lines: [line],
      });
    }
  });

  if (current) {
    sections.push(current);
  }

  const icons = ["◎", "⚠", "⚡", "🔒", "◈", "✦", "✎"];

  if (sections.length <= 1) {
    const codeMatch = content.match(/```python([\s\S]*?)```/);

    if (codeMatch) {
      const before = content.slice(0, content.indexOf("```python"));

      const after = content.slice(content.indexOf("```") + codeMatch[0].length);

      return (
        <div className="review-raw">
          <p className="review-text">{before}</p>

          <CodeBlock code={codeMatch[1].trim()} />

          <p className="review-text">{after}</p>
        </div>
      );
    }

    return <p className="review-text">{content}</p>;
  }

  return (
    <div className="review-sections">
      {sections.map((sec, i) => {
        if (!sec.title) {
          return null;
        }

        const body = sec.lines.join("\n").trim();

        const codeMatch = body.match(/```(?:python)?([\s\S]*?)```/);

        return (
          <div key={i} className="review-card">
            <div className="review-card-header">
              <span className="review-icon">{icons[i % icons.length]}</span>

              <span className="review-card-title">{sec.title}</span>
            </div>

            {codeMatch ? (
              <>
                <p className="review-card-body">
                  {body.slice(0, body.indexOf("```")).trim()}
                </p>

                <CodeBlock code={codeMatch[1].trim()} />

                <p className="review-card-body">
                  {body.slice(body.indexOf("```") + codeMatch[0].length).trim()}
                </p>
              </>
            ) : (
              <p className="review-card-body">{body}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("generate");
  const [task, setTask] = useState("");
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setResult(null);
      setError(null);
    }, 0);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [tab]);

  const handleGenerate = async () => {
    if (!task.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE}/api/generate-code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      setResult(data.generated_code);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (!code.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE}/api/review-code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      setResult(data.review);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      if (tab === "generate") {
        handleGenerate();
      } else {
        handleReview();
      }
    }
  };

  return (
    <div className="app">
      <div className="header">
        <p className="header-eyebrow">AI Code Assistant</p>

        <h1 className="header-title">
          Write better code,
          <br />
          <em>effortlessly.</em>
        </h1>
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <div className="tabs">
          {TABS.map((item) => (
            <button
              key={item.id}
              className={`tab-btn ${tab === item.id ? "active" : ""}`}
              onClick={() => setTab(item.id)}
            >
              <span className="tab-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {tab === "generate" && (
          <div className="panel">
            <div>
              <p className="field-label">Task description</p>

              <div className="textarea-wrap">
                <textarea
                  rows={4}
                  placeholder="Describe what you want to build"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  onKeyDown={handleKey}
                />
              </div>
            </div>

            <div className="actions">
              <button
                className="run-btn"
                onClick={handleGenerate}
                disabled={loading || !task.trim()}
              >
                {loading ? (
                  <>
                    <div
                      className="loading-spinner"
                      style={{
                        width: 12,
                        height: 12,
                      }}
                    />
                    Generating
                  </>
                ) : (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Generate
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="error-box">
                <span className="error-icon">⚠</span>

                <span className="error-text">{error}</span>
              </div>
            )}

            {loading && (
              <div className="loading-box">
                <div className="loading-spinner" />

                <span className="loading-text">
                  Writing your code
                  <AnimatedDots />
                </span>
              </div>
            )}

            {result && !loading && (
              <div className="result-section">
                <p className="result-label">
                  <span className="result-dot" />
                  Generated output
                </p>

                <CodeBlock code={result} />
              </div>
            )}
          </div>
        )}

        {tab === "review" && (
          <div className="panel">
            <div>
              <p className="field-label">Paste your code</p>

              <textarea
                className="code-textarea"
                rows={10}
                placeholder="Paste your code here for review"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKey}
              />
            </div>

            <div className="actions">
              <button
                className="run-btn"
                onClick={handleReview}
                disabled={loading || !code.trim()}
              >
                {loading ? (
                  <>
                    <div
                      className="loading-spinner"
                      style={{
                        width: 12,
                        height: 12,
                      }}
                    />
                    Reviewing
                  </>
                ) : (
                  <>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    Review
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="error-box">
                <span className="error-icon">⚠</span>

                <span className="error-text">{error}</span>
              </div>
            )}

            {loading && (
              <div className="loading-box">
                <div className="loading-spinner" />

                <span className="loading-text">
                  Analyzing your code
                  <AnimatedDots />
                </span>
              </div>
            )}

            {result && !loading && (
              <div className="result-section">
                <p className="result-label">
                  <span className="result-dot" />
                  Code review
                </p>

                <ReviewSection content={result} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

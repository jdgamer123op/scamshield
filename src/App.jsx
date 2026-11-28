import { useState } from "react";
import "./App.css";

const API_URL = "https://scamshield-qv45.onrender.com";
export default function App() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(null);
  const [imageResult, setImageResult] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);

  async function handleScan(event) {
    event.preventDefault();

    if (!message.trim()) {
      setResult({
        label: "Add a message",
        status: "empty",
        description: "Paste a message above, then scan it.",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Message analysis failed.");
      }

      setResult({
        label: "AI analysis",
        status: "medium",
        description: data.analysis || "No analysis was returned.",
      });
    } catch (error) {
      setResult({
        label: "Could not analyze",
        status: "empty",
        description:
          error.message ||
          "Could not connect to the backend. Make sure the Python server is running.",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleImageScan(event) {
    event.preventDefault();

    if (!image) {
      setImageResult({
        label: "Choose an image",
        status: "empty",
        description: "Select a screenshot before analyzing it.",
      });
      return;
    }

    setImageLoading(true);
    setImageResult(null);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch(`${API_URL}/analyze-image`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Screenshot analysis failed.");
      }

      setImageResult({
        label: "AI screenshot analysis",
        status: "medium",
        description: data.analysis || "No analysis was returned.",
      });
    } catch (error) {
      setImageResult({
        label: "Could not analyze",
        status: "empty",
        description:
          error.message ||
          "Could not connect to the backend. Make sure the Python server is running.",
      });
    } finally {
      setImageLoading(false);
    }
  }

  function handleImageChange(event) {
    const selectedImage = event.target.files?.[0] || null;

    setImage(selectedImage);
    setImageResult(null);
  }

  function loadExample() {
    setMessage(
      "URGENT: Your bank account will be blocked today. Share your OTP immediately to verify your account."
    );
    setResult(null);
  }

  function clearMessage() {
    setMessage("");
    setResult(null);
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="/" aria-label="ScamShield home">
          <span className="brand-mark">S</span>
          <span>
            Scam<span className="brand-light">Shield</span>
          </span>
        </a>

        <div className="topbar-status">
          <span className="status-dot" />
          MESSAGE CHECKER
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            DIGITAL SAFETY, REIMAGINED
          </div>

          <h1>
            Don’t trust
            <br />
            <span>the message.</span>
            <br />
            Verify it.
          </h1>

          <p className="hero-description">
            Spot suspicious language before you click, reply, or share
            sensitive information.
          </p>

          <div className="trust-row">
            <span className="trust-icon">✦</span>
            <span>Pause for a second. Protect what matters.</span>
          </div>
        </div>

        <div className="shield-stage" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="shield-shadow" />
          <div className="shield-3d">
            <div className="shield-face">
              <svg viewBox="0 0 120 140" className="shield-svg">
                <path
                  d="M60 8 105 25v37c0 31-19 54-45 69C34 116 15 93 15 62V25L60 8Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="m39 69 14 14 29-32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="shield-label">SCAMSHIELD</span>
            </div>
          </div>
          <div className="floating-chip chip-top">
            <span className="chip-dot" />
            CHECK BEFORE YOU CLICK
          </div>
          <div className="floating-chip chip-bottom">
            <span>✦</span> Your digital safety layer
          </div>
        </div>
      </section>

      <section className="scanner-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">THE SCAN STATION</span>
            <h2>Check a message</h2>
          </div>
          <div className="scan-badge">
            <span className="status-dot" />
            READY TO SCAN
          </div>
        </div>

        <form className="scanner-card" onSubmit={handleScan}>
          <div className="scanner-card-top">
            <div className="card-label">
              <span className="input-icon">⌁</span>
              <label htmlFor="message">Message content</label>
            </div>
            <span className="private-label">
              <span>◇</span> Don’t include real passwords or OTPs
            </span>
          </div>

          <textarea
            id="message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setResult(null);
            }}
            placeholder="Paste a suspicious SMS, email, or chat message here..."
            rows={6}
          />

          <div className="scanner-actions">
            <button className="text-button" type="button" onClick={loadExample}>
              Try a sample message <span>↗</span>
            </button>

            <div className="action-right">
              <button
                className="clear-button"
                type="button"
                onClick={clearMessage}
              >
                Clear
              </button>
              <button
                className="scan-button"
                type="submit"
                disabled={loading}
              >
                <span>{loading ? "Analyzing..." : "Scan message"}</span>
                <span className="button-arrow">↗</span>
              </button>
            </div>
          </div>
        </form>

        {result && (
          <section
            className={`result-card result-${result.status}`}
            aria-live="polite"
          >
            <div className="result-icon">!</div>
            <div className="result-content">
              <div className="result-topline">
                <span className="result-label">SCAN RESULT</span>
                <strong>{result.label}</strong>
              </div>
              <p>{result.description}</p>
            </div>
          </section>
        )}

        <div className="scanner-footnote">
          <span className="footnote-icon">ⓘ</span>
          AI results are estimates, not guarantees. Verify suspicious messages
          through the organization’s official contact details.
        </div>
      </section>

      <section className="scanner-section image-scanner-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">SCREENSHOT CHECK</span>
            <h2>Check an image</h2>
          </div>
          <div className="scan-badge">
            <span className="status-dot" />
            IMAGE SCANNER
          </div>
        </div>

        <form className="scanner-card" onSubmit={handleImageScan}>
          <div className="scanner-card-top">
            <div className="card-label">
              <span className="input-icon">⌁</span>
              <label htmlFor="screenshot">Upload a screenshot</label>
            </div>
            <span className="private-label">
              Image files only · Max 8 MB
            </span>
          </div>

          <input
            id="screenshot"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {image && (
            <div className="image-preview">
              <img
                src={URL.createObjectURL(image)}
                alt="Selected screenshot preview"
                style={{
                  display: "block",
                  maxWidth: "100%",
                  maxHeight: "320px",
                  objectFit: "contain",
                  marginTop: "16px",
                  borderRadius: "12px",
                }}
              />
              <p>{image.name}</p>
            </div>
          )}

          <div className="scanner-actions">
            <span className="private-label">
              Don’t upload screenshots containing private information.
            </span>

            <div className="action-right">
              <button
                className="clear-button"
                type="button"
                onClick={() => {
                  setImage(null);
                  setImageResult(null);
                  const input = document.getElementById("screenshot");
                  if (input) input.value = "";
                }}
              >
                Clear
              </button>

              <button
                className="scan-button"
                type="submit"
                disabled={!image || imageLoading}
              >
                <span>
                  {imageLoading ? "Analyzing..." : "Analyze screenshot"}
                </span>
                <span className="button-arrow">↗</span>
              </button>
            </div>
          </div>
        </form>

        {imageResult && (
          <section
            className={`result-card result-${imageResult.status}`}
            aria-live="polite"
          >
            <div className="result-icon">!</div>
            <div className="result-content">
              <div className="result-topline">
                <span className="result-label">SCREENSHOT RESULT</span>
                <strong>{imageResult.label}</strong>
              </div>
              <p>{imageResult.description}</p>
            </div>
          </section>
        )}

        <div className="scanner-footnote">
          <span className="footnote-icon">ⓘ</span>
          Screenshot analysis requires a vision-capable Groq model configured
          in your Python backend.
        </div>
      </section>

      <footer className="footer">
        <span>
          SCAMSHIELD <span className="footer-separator">/</span> STAY ALERT.
          STAY SAFE.
        </span>
        <span className="footer-status">
          <span className="status-dot" /> PROTECTION STARTS WITH A CHECK
        </span>
      </footer>
    </main>
  );
}
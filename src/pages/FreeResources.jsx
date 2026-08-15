import { useState } from "react";
import interestTopics from "../data/interests_topics";

function FreeResources() {
  const [interest, setInterest] = useState("");
  const [customInterest, setCustomInterest] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [aiSubjects, setAiSubjects] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubjectToggle = (subj) => {
    setSubjects((prev) =>
      prev.includes(subj)
        ? prev.filter((s) => s !== subj)
        : [...prev, subj]
    );
  };

  const fetchAIResources = async () => {
    setLoading(true);
    setError("");
    setAiSubjects([]);
    setResources([]);

    try {
      const res = await fetch("http://localhost:5000/api/ai/resources", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          interest: interest === "OTHER" ? customInterest : interest,
          subjects
        })
      });

      if (!res.ok) {
        throw new Error("AI request failed");
      }

      const data = await res.json();
      setAiSubjects(data.subjects || []);
      setResources(data.resources || []);

    } catch (err) {
      console.error(err);
      setError("Failed to fetch AI resources. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="dashboard-page">
      <section className="dashboard-section">
        <h2 className="section-heading">Free Learning Resources (AI Powered)</h2>

        {/* INTEREST */}
        <div className="form-group" style={{ marginBottom: "1.5rem" }}>
          <label htmlFor="interest-select">Select Interest</label>
          <select
            id="interest-select"
            value={interest}
            onChange={(e) => {
              setInterest(e.target.value);
              setSubjects([]);
              setAiSubjects([]);
              setResources([]);
            }}
          >
            <option value="">-- Select --</option>
            {Object.keys(interestTopics).map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
            <option value="OTHER">Other (AI Powered)</option>
          </select>
        </div>

        {/* OTHER INTEREST */}
        {interest === "OTHER" && (
          <div className="form-group" style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="custom-interest-input">Enter Your Interest</label>
            <input
              id="custom-interest-input"
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="e.g. Game Development, Blockchain"
            />
          </div>
        )}

        {/* SUBJECTS (OPTIONAL) */}
        {interest && interest !== "OTHER" && (
          <div className="form-group" style={{ marginBottom: "1.5rem" }}>
            <label>Select Subjects (Optional)</label>
            <div className="topic-grid">
              {interestTopics[interest].map((subj) => (
                <label key={subj} className="topic-item">
                  <input
                    type="checkbox"
                    checked={subjects.includes(subj)}
                    onChange={() => handleSubjectToggle(subj)}
                  />
                  {subj}
                </label>
              ))}
            </div>
          </div>
        )}

        <button
          className={`cta-button ${loading ? "loading" : ""}`}
          disabled={
            loading ||
            !interest ||
            (interest === "OTHER" && !customInterest)
          }
          onClick={fetchAIResources}
          style={{ width: "100%", padding: "0.85rem 2rem", borderRadius: "10px", marginTop: "1rem" }}
        >
          {loading ? "⚡ AI is crafting your roadmap..." : "Find Free Resources"}
        </button>

        {/* ERROR */}
        {error && (
          <div className="error-card">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* AI SUBJECTS */}
        {aiSubjects.length > 0 && (
          <div style={{ marginTop: "2rem" }}>
            <hr />
            <h3 className="sub-heading">💡 Recommended Core Subjects</h3>
            <ul className="subjects-list">
              {aiSubjects.map((s, i) => (
                <li key={i} className="subject-badge">
                  <span>📘</span> {s}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* RESOURCES */}
        {resources.length > 0 && (
          <div style={{ marginTop: "2rem" }}>
            <hr />
            <h3 className="sub-heading">🚀 Free Learning Resources</h3>

            <div className="resource-grid">
              {resources.map((r, i) => (
                <div key={i} className="resource-card">
                  <div>
                    <h4>{r.title}</h4>
                    <p><b>Platform:</b> {r.platform}</p>
                  </div>
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noreferrer"
                    className="resource-btn"
                  >
                    Open Course →
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default FreeResources;

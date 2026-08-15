import { useState } from "react";
import { useNavigate } from "react-router-dom";
import rawQuestions from "../data/riasec_questions.json";
import { normalizeRiasec } from "../data/normalizeRiasec";
import interestTopics from "../data/interests_topics";
import coursesData from "../data/courses.json";

function CareerQuizPage() {
  const navigate = useNavigate();

  /* ========= STATE ========= */
  const [stage, setStage] = useState("setup"); // setup | quiz | result
  const [selectedInterest, setSelectedInterest] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const questions = normalizeRiasec(rawQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const [scores, setScores] = useState({
    R: 0, I: 0, A: 0, S: 0, E: 0, C: 0
  });

  const [finalResults, setFinalResults] = useState([]);

  if (!questions.length) {
    return <p style={{ padding: "2rem" }}>Loading quiz…</p>;
  }

  /* ================= SETUP ================= */
  if (stage === "setup") {
    return (
      <main className="dashboard-page">
        <section className="dashboard-section">
          <h2 className="section-heading">Career Quiz Setup</h2>

          <div className="form-group" style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="quiz-interest-select">Select Interest Area</label>
            <select
              id="quiz-interest-select"
              value={selectedInterest}
              onChange={(e) => {
                setSelectedInterest(e.target.value);
                setSelectedSubjects([]);
              }}
            >
              <option value="">-- Select Interest --</option>
              {Object.keys(interestTopics).map(i => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          {selectedInterest && (
            <div className="form-group" style={{ marginBottom: "1.5rem" }}>
              <label>Select Subjects You Like</label>
              <div className="topic-grid">
                {interestTopics[selectedInterest].map(subj => (
                  <label key={subj} className="topic-item">
                    <input
                      type="checkbox"
                      checked={selectedSubjects.includes(subj)}
                      onChange={() =>
                        setSelectedSubjects(prev =>
                          prev.includes(subj)
                            ? prev.filter(s => s !== subj)
                            : [...prev, subj]
                        )
                      }
                    />
                    {subj}
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            className="cta-button"
            disabled={!selectedInterest || selectedSubjects.length === 0}
            onClick={() => setStage("quiz")}
            style={{ width: "100%", padding: "0.85rem 2rem", borderRadius: "10px", marginTop: "1rem" }}
          >
            Start Personality Test
          </button>
        </section>
      </main>
    );
  }

  /* ================= QUIZ ================= */
  if (stage === "quiz") {
    const question = questions[currentIndex];

    const handleAnswer = (type) => {
      setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
      setAnsweredCount(c => c + 1);

      if (currentIndex < questions.length - 1) {
        setCurrentIndex(i => i + 1);
      }
    };

    const calculateResults = () => {
      if (answeredCount === 0) return;

      const ranked = coursesData
        .filter(c => c.Suitable_Interests === selectedInterest)
        .map(c => {
          const matchedSubjects = c.required_subjects.filter(s =>
            selectedSubjects.includes(s)
          );

          const subjectScore =
            matchedSubjects.length / c.required_subjects.length;

          const personalityScore =
            (scores.R + scores.I + scores.A + scores.S + scores.E + scores.C) /
            answeredCount;

          const finalScore =
            0.5 * personalityScore +
            0.3 * subjectScore +
            0.2 * 1;

          return {
            career_name: c.career_name,
            score: finalScore,
            matchedSubjects,
            explanation: {
              personality: "Based on your personality responses so far",
              subjects: matchedSubjects.join(", "),
              interest: selectedInterest
            }
          };
        })
        .filter(c => c.score > 0)
        .sort((a, b) => b.score - a.score);

      localStorage.setItem("careerResults", JSON.stringify(ranked));
      setFinalResults(ranked);
      setStage("result");
    };

    return (
      <main className="dashboard-page">
        <section className="dashboard-section quiz-card">

          <div className="quiz-progress">
            <div
              className="quiz-progress-fill"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="quiz-question">{question.text}</div>

          <div className="quiz-options">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                className="quiz-option-btn"
                onClick={() => handleAnswer(opt.type)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="quiz-footer" style={{ display: "flex", gap: "1rem" }}>
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(i => Math.max(i - 1, 0))}
            >
              ⬅️ Previous
            </button>

            <button onClick={calculateResults} className="cta-button">
              Get Result Now ✅
            </button>

            <button
              disabled={currentIndex >= questions.length - 1}
              onClick={() => setCurrentIndex(i => i + 1)}
            >
              Next ➡️
            </button>
          </div>

        </section>
      </main>
    );
  }

  /* ================= RESULT ================= */
  if (stage === "result") {
    return (
      <main className="dashboard-page">
        <section className="dashboard-section quiz-result-card">

          <h2 className="section-heading">🎯 Career Matches</h2>

          {finalResults.slice(0, 5).map((c, i) => (
            <div key={c.career_name} className="result-item">
              <h3>{i + 1}. {c.career_name}</h3>
              <p>Match Score: {Math.round(c.score * 100)}%</p>
              <p>🧠 {c.explanation.personality}</p>
              <p>📘 Subjects: {c.explanation.subjects}</p>
              <p>🎯 Interest: {c.explanation.interest}</p>
            </div>
          ))}

          <div className="result-actions">
            <button className="cta-button" onClick={() => navigate("/dashboard")}>
              Go to Dashboard →
            </button>
          </div>

        </section>
      </main>
    );
  }
}

export default CareerQuizPage;

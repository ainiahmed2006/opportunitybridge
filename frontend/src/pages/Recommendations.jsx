import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Recommendations() {
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [adviceFor, setAdviceFor] = useState("");
  const [adviceText, setAdviceText] = useState("");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function loadRecommendations() {
      const response = await fetch("http://localhost:5000/api/recommendations", {
        headers: { Authorization: token },
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        setResults(data);
      }
      setLoading(false);
    }
    loadRecommendations();
  }, []);

  async function handleApply(id) {
    const response = await fetch("http://localhost:5000/api/applications/" + id, {
      method: "POST",
      headers: { Authorization: token },
    });
    const data = await response.json();
    setMessage(data.message);
  }

  async function handleAdvice(item) {
    setAdviceFor(item.internship._id);
    setAdviceText("Generating advice...");

    const response = await fetch("http://localhost:5000/api/ai/advice", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({
        title: item.internship.title,
        matchScore: item.matchScore,
        matchedSkills: item.matchedSkills,
        missingSkills: item.missingSkills,
      }),
    });
    const data = await response.json();
    setAdviceText(data.advice || data.message);
  }

  return (
    <div className="page">
      <h2>Recommended for you</h2>
      <p className="muted">Ranked by how many required skills you already have.</p>

      {message && <div className="notice">{message}</div>}

      {loading && <div className="empty">Finding your matches...</div>}

      {!loading && results.length === 0 && (
        <div className="empty">
          No matches yet. <Link to="/profile" className="link">Add your skills</Link> to get started.
        </div>
      )}

      {results.map((item) => (
        <div className="card" key={item.internship._id}>
          <div className="card-head">
            <div>
              <h3>{item.internship.title}</h3>
              <p className="meta">{item.internship.company} · {item.internship.location}</p>
            </div>
            <div className="score">{item.matchScore}%</div>
          </div>

          <div className="meter">
            <div className="meter-fill" style={{ width: item.matchScore + "%" }}></div>
          </div>

          <p className="label">Skills you have</p>
          <div className="chips">
            {item.matchedSkills.length === 0 && <span className="meta">None yet</span>}
            {item.matchedSkills.map((skill) => (
              <span className="chip ok" key={skill}>{skill}</span>
            ))}
          </div>

          <p className="label">Skills to learn</p>
          <div className="chips">
            {item.missingSkills.length === 0 && (
              <span className="meta">Nothing missing, you meet every requirement.</span>
            )}
            {item.missingSkills.map((skill) => (
              <span className="chip miss" key={skill}>{skill}</span>
            ))}
          </div>

          <div className="row actions">
            <button onClick={() => handleApply(item.internship._id)}>Apply</button>
            <button className="ghost" onClick={() => handleAdvice(item)}>Get AI advice</button>
          </div>

          {adviceFor === item.internship._id && <div className="advice">{adviceText}</div>}
        </div>
      ))}
    </div>
  );
}

export default Recommendations;
import { useState, useEffect } from "react";

function Internships() {
  const [internships, setInternships] = useState([]);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [skill, setSkill] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  async function loadInternships() {
    setLoading(true);

    const url =
      "http://localhost:5000/api/internships?title=" + encodeURIComponent(title) +
      "&location=" + encodeURIComponent(location) +
      "&skill=" + encodeURIComponent(skill);

    const response = await fetch(url, { headers: { Authorization: token } });
    const data = await response.json();

    if (Array.isArray(data)) {
      setInternships(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadInternships();
  }, []);

  async function handleApply(id) {
    const response = await fetch("http://localhost:5000/api/applications/" + id, {
      method: "POST",
      headers: { Authorization: token },
    });
    const data = await response.json();
    setMessage(data.message);
  }

  return (
    <div className="page">
      <h2>Internships</h2>
      <p className="muted">Search by role, location or skill.</p>

      <div className="card">
        <div className="row">
          <input placeholder="Role" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <input placeholder="Skill" value={skill} onChange={(e) => setSkill(e.target.value)} />
          <button onClick={loadInternships}>Search</button>
        </div>
      </div>

      {message && <div className="notice">{message}</div>}

      {loading && <div className="empty">Loading internships...</div>}

      {!loading && internships.length === 0 && (
        <div className="empty">No internships match your search.</div>
      )}

      {internships.map((item) => (
        <div className="card" key={item._id}>
          <div className="card-head">
            <div>
              <h3>{item.title}</h3>
              <p className="meta">{item.company} · {item.location}</p>
            </div>
            <div className="meta">₹{item.stipend} / month</div>
          </div>

          <p>{item.description}</p>

          <div className="chips">
            {item.requiredSkills.map((skill) => (
              <span className="chip" key={skill}>{skill}</span>
            ))}
          </div>

          <div className="actions">
            <button onClick={() => handleApply(item._id)}>Apply</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Internships;
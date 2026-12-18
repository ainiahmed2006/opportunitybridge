import { useState, useEffect } from "react";

function Admin() {
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [stipend, setStipend] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  async function loadData() {
    const response1 = await fetch("http://localhost:5000/api/internships", {
      headers: { Authorization: token },
    });
    const data1 = await response1.json();
    if (Array.isArray(data1)) {
      setInternships(data1);
    }

    const response2 = await fetch("http://localhost:5000/api/applications/all", {
      headers: { Authorization: token },
    });
    const data2 = await response2.json();
    if (Array.isArray(data2)) {
      setApplications(data2);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAdd() {
    // Turn "HTML, CSS, Python" into ["HTML", "CSS", "Python"]
    const parts = skillsText.split(",");
    const requiredSkills = [];
    for (let i = 0; i < parts.length; i++) {
      const skill = parts[i].trim();
      if (skill !== "") {
        requiredSkills.push(skill);
      }
    }

    await fetch("http://localhost:5000/api/internships", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({
        title: title,
        company: company,
        location: location,
        description: description,
        stipend: stipend,
        requiredSkills: requiredSkills,
      }),
    });

    setMessage("Internship added!");
    setTitle("");
    setCompany("");
    setLocation("");
    setDescription("");
    setStipend("");
    setSkillsText("");
    loadData();
  }

  async function handleDelete(id) {
    await fetch("http://localhost:5000/api/internships/" + id, {
      method: "DELETE",
      headers: { Authorization: token },
    });
    loadData();
  }

  async function handleStatusChange(id, newStatus) {
    await fetch("http://localhost:5000/api/applications/" + id + "/status", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ status: newStatus }),
    });
    loadData();
  }

  if (role !== "admin") {
    return (
      <div className="page">
        <h2>Admins only</h2>
        <p className="muted">You need an admin account to see this page.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Admin dashboard</h2>
      <p className="muted">Review applicants first, then manage listings.</p>

      <h3 className="section">Applications ({applications.length})</h3>

      {applications.length === 0 && (
        <div className="empty">No one has applied yet.</div>
      )}

      {applications.map((item) => {
        if (item.student === null || item.internship === null) {
          return null;
        }
        return (
          <div className="card" key={item._id}>
            <div className="card-head">
              <div>
                <h3>{item.student.name}</h3>
                <p className="meta">{item.student.email}</p>
                <p className="meta">
                  Applied for {item.internship.title} at {item.internship.company}
                </p>
              </div>
              <div className="row">
                <span className={"pill " + item.status}>{item.status}</span>
                <select
                  value={item.status}
                  onChange={(e) => handleStatusChange(item._id, e.target.value)}
                >
                  <option>Applied</option>
                  <option>Shortlisted</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
              </div>
            </div>
          </div>
        );
      })}

      <h3 className="section">Add internship</h3>

      <div className="card">
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
        <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Stipend" value={stipend} onChange={(e) => setStipend(e.target.value)} />
        <input placeholder="Required skills (comma separated)" value={skillsText} onChange={(e) => setSkillsText(e.target.value)} />
        <div className="actions">
          <button onClick={handleAdd}>Add internship</button>
        </div>
        {message && <div className="notice">{message}</div>}
      </div>

      <h3 className="section">All internships ({internships.length})</h3>

      {internships.map((item) => (
        <div className="card" key={item._id}>
          <div className="card-head">
            <div>
              <h3>{item.title}</h3>
              <p className="meta">{item.company} · {item.location}</p>
            </div>
            <button className="danger" onClick={() => handleDelete(item._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Admin;
import { useState, useEffect } from "react";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const name = localStorage.getItem("name");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function loadApplications() {
      const response = await fetch("http://localhost:5000/api/applications", {
        headers: { Authorization: token },
      });
      const data = await response.json();

      if (Array.isArray(data)) {
        setApplications(data);
      }
    }
    loadApplications();
  }, []);

  let shortlisted = 0;
  let selected = 0;
  let rejected = 0;

  for (let i = 0; i < applications.length; i++) {
    if (applications[i].status === "Shortlisted") shortlisted++;
    if (applications[i].status === "Selected") selected++;
    if (applications[i].status === "Rejected") rejected++;
  }

  return (
    <div className="page">
      <h2>Welcome, {name}</h2>
      <p className="muted">Here is where your applications stand.</p>

      <div className="stats">
        <div className="card stat"><h3>{applications.length}</h3><p>Applied</p></div>
        <div className="card stat"><h3>{shortlisted}</h3><p>Shortlisted</p></div>
        <div className="card stat"><h3>{selected}</h3><p>Selected</p></div>
        <div className="card stat"><h3>{rejected}</h3><p>Rejected</p></div>
      </div>

      <h3 className="section">My applications</h3>

      {applications.length === 0 && (
        <div className="empty">You have not applied to anything yet.</div>
      )}

      {applications.map((item) => {
        if (item.internship === null) {
          return null;
        }
        return (
          <div className="card" key={item._id}>
            <div className="card-head">
              <div>
                <h3>{item.internship.title}</h3>
                <p className="meta">{item.internship.company} · {item.internship.location}</p>
              </div>
              <span className={"pill " + item.status}>{item.status}</span>
            </div>
            <p className="meta">Applied on {new Date(item.appliedAt).toLocaleDateString()}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Dashboard;
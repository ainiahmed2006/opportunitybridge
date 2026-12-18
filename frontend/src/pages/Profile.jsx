import { useState, useEffect } from "react";

function Profile() {
  const [education, setEducation] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  // Runs once when the page opens: load my saved profile
  useEffect(() => {
    async function loadProfile() {
      const response = await fetch("http://localhost:5000/api/profile", {
        headers: { Authorization: token },
      });
      const data = await response.json();
      setEducation(data.education || "");
      setSkillsText((data.skills || []).join(", "));
    }
    loadProfile();
  }, []);

  async function handleSave() {
    // Turn "HTML, CSS, Python" into ["HTML", "CSS", "Python"]
    const parts = skillsText.split(",");
    const skills = [];
    for (let i = 0; i < parts.length; i++) {
      const skill = parts[i].trim();
      if (skill !== "") {
        skills.push(skill);
      }
    }

    await fetch("http://localhost:5000/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ education: education, skills: skills }),
    });

    setMessage("Profile saved!");
  }

  return (
    <div className="page">
      <div className="card">
        <h2>My Profile</h2>
        <p>Education</p>
        <input
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          placeholder="e.g. B.Tech Computer Science"
        />
        <p>Skills (separate with commas)</p>
        <input
          value={skillsText}
          onChange={(e) => setSkillsText(e.target.value)}
          placeholder="e.g. HTML, CSS, Python"
        />
        <button onClick={handleSave}>Save</button>
        <p style={{ color: "green" }}>{message}</p>
      </div>
    </div>
  );
}

export default Profile;
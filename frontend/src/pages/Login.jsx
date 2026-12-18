import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit() {
    let url = "http://localhost:5000/api/auth/login";
    let body = { email: email, password: password };

    if (isRegister) {
      url = "http://localhost:5000/api/auth/register";
      body = { name: name, email: email, password: password };
    }

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      localStorage.setItem("role", data.role);
      navigate("/dashboard");
    } else if (isRegister && response.ok) {
      setMessage("Account created! Now login.");
      setIsRegister(false);
    } else {
      setMessage(data.message);
    }
  }

  return (
    <div className="box">
      <h1 className="logo">OpportunityBridge</h1>
      <p className="muted">Match your skills to the right internship.</p>
      <h2>{isRegister ? "Create account" : "Log in"}</h2>

      {isRegister && (
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      )}
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {isRegister ? "Register" : "Login"}
      </button>

      <p style={{ color: "red" }}>{message}</p>

      <p className="link" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </p>
    </div>
  );
}

export default Login;
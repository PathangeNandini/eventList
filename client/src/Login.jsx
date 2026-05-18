import { useState } from "react";

function Login({ setPage, setRole }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = () => {
    fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          localStorage.setItem("userId", data.userId);
          localStorage.setItem("role", data.role);

          setRole(data.role); // 🔥 important
          alert("Login successful");
          setPage("home");
        } else {
          alert("Invalid credentials");
        }
      });
  };

  return (
    <div className="form-box">
      <h2>Login</h2>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button className="primary-btn" onClick={handleLogin}>
        Login
      </button>

      <button className="secondary-btn" onClick={() => setPage("home")}>
        Back
      </button>
    </div>
  );
}

export default Login;
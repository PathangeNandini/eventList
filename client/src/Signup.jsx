import { useState } from "react";

function Signup({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = () => {
    fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(form)
    })
    .then(() => {
  alert("Signup successful 🎉 Please login");
  setPage("login");
});
  };

  return (
    <div className="form-box">
      <h2>Signup</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="password" placeholder="Password" onChange={handleChange} />

      <select name="role" onChange={handleChange}>
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
      </select>

      <button className="primary-btn" onClick={handleSignup}>Signup</button>
      <button className="secondary-btn" onClick={() => setPage("home")}>Back</button>
    </div>
  );
}

export default Signup;
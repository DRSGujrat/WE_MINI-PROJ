import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Signup() {
  const { login: setAuth } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const payload = await signUp({ name, email, password });
      setAuth(payload);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page shell">
      <div className="card auth-card">
        <h1>Sign Up</h1>
        {error && <div className="alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} type="text" required />
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} />
          <button type="submit">Create account</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

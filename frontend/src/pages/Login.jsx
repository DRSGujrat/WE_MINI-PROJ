import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const { login: setAuth } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const payload = await login({ email, password });
      setAuth(payload);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page shell">
      <div className="card auth-card">
        <h1>Login</h1>
        {error && <div className="alert">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          <label>Password</label>
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          <button type="submit">Sign In</button>
        </form>
        <p>
          New? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

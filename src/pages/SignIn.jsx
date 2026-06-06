import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("isLoggedIn", "true");

      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <button className="back-btn" type="button" onClick={() => navigate(-1)} aria-label="Go back">←</button>
        <h1 className="title-large">Signin to your<br/>PopX account</h1>
        <p className="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="field-label">Email Address</label>
            <input
              className="text-input"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="field-label">Password</label>
            <input
              className="text-input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={`btn-primary ${!email || !password ? "btn-disabled" : ""}`}
            disabled={!email || !password}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
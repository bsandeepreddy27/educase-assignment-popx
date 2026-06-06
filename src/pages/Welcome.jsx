import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="auth-screen welcome-screen">
      <div className="auth-card">
        <h1 className="title-large">Welcome to PopX</h1>
        <p className="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <div style={{display:'flex', flexDirection:'column', gap:12, marginTop:18}}>
          <button className="btn-primary spaced-bottom" onClick={() => navigate('/signup')}>Create Account</button>
          <button className="btn-secondary" onClick={() => navigate('/signin')}>Already Registered? Login</button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
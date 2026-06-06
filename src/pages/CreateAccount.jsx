import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateAccount() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [isAgency, setIsAgency] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {
      name,
      phone,
      email,
      password,
      company,
      isAgency,
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created");

    navigate("/signin");
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <button className="back-btn" type="button" onClick={() => navigate(-1)} aria-label="Go back">←</button>
        <h1 className="title-large">Create your<br/>PopX account</h1>
        <p className="lead">Please fill the details below to create your account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="field-label">Full Name*</label>
            <input className="text-input" placeholder="Marry Doe" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="field-label">Phone number*</label>
            <input className="text-input" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="field-label">Email address*</label>
            <input className="text-input" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="field-label">Password *</label>
            <input className="text-input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="field-label">Company name</label>
            <input className="text-input" placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="field-label" style={{color:'#222'}}>Are you an Agency?*</label>
            <div style={{display:'flex', gap:16, alignItems:'center', marginTop:8}}>
              <label style={{display:'flex', gap:8, alignItems:'center'}}>
                <input type="radio" name="agency" value="yes" onChange={() => setIsAgency(true)} />
                <span>Yes</span>
              </label>
              <label style={{display:'flex', gap:8, alignItems:'center'}}>
                <input type="radio" name="agency" value="no" onChange={() => setIsAgency(false)} />
                <span>No</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn-primary">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccount;
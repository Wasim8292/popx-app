import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      
      <h2 className="title">
        Signin to your <br /> PopX account
      </h2>

      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit.
      </p>

    <div className="form-group">
  <div className="input-box">
    <span>Email Address</span>
    <input type="email" placeholder="Enter email address" />
  </div>
</div>

<div className="form-group">
  <div className="input-box">
    <span>Password</span>
    <input type="password" placeholder="Enter password" />
  </div>
</div>

      <button className="login-btn" onClick={() => navigate("/profile")}>
        Login
      </button>

    </div>
  );
}
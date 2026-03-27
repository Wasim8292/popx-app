import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">

      <h2 className="title">
        Create your <br /> PopX account
      </h2>

      {/* INPUTS */}
      <div className="form-group">
        <div className="input-box">
          <span>Full Name*</span>
          <input type="text" placeholder="Marry Doe" />
        </div>
      </div>

      <div className="form-group">
        <div className="input-box">
          <span>Phone number*</span>
          <input type="text" placeholder="Marry Doe" />
        </div>
      </div>

      <div className="form-group">
        <div className="input-box">
          <span>Email address*</span>
          <input type="email" placeholder="Marry Doe" />
        </div>
      </div>

      <div className="form-group">
        <div className="input-box">
          <span>Password*</span>
          <input type="password" placeholder="Marry Doe" />
        </div>
      </div>

      <div className="form-group">
        <div className="input-box">
          <span>Company name</span>
          <input type="text" placeholder="Marry Doe" />
        </div>
      </div>

      {/* RADIO */}
      <div className="radio-group">
        <p className="radio-title">Are you an Agency?*</p>

        <div className="radio-options">
          <label>
            <input type="radio" name="agency" defaultChecked />
            Yes
          </label>

          <label>
            <input type="radio" name="agency" />
            No
          </label>
        </div>
      </div>

      <button className="primary-btn" onClick={() => navigate("/profile")}>
        Create Account
      </button>

    </div>
  );
}
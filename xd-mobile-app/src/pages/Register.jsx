import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BottomNav from "../components/BottomNav";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    localStorage.setItem("user", JSON.stringify(formData));
    navigate("/profile");
  };

  return (
    <div className="register">
      <h1>Create your <br /> PopX account</h1>

      <div className="form-group">
        <label>Full Name*</label>
        <input name="name" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Phone number*</label>
        <input name="phone" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Email address*</label>
        <input name="email" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Password*</label>
        <input type="password" name="password" onChange={handleChange} />
      </div>

      <div className="form-group">
        <label>Company name</label>
        <input name="company" onChange={handleChange} />
      </div>

      <div className="radio-group">
        <p>Are you an Agency?*</p>
        <label>
          <input
            type="radio"
            name="agency"
            value="Yes"
            defaultChecked
            onChange={handleChange}
          /> Yes
        </label>
        <label>
          <input
            type="radio"
            name="agency"
            value="No"
            onChange={handleChange}
          /> No
        </label>
      </div>

      <button className="primary-btn full-btn" onClick={handleSubmit}>
        Create Account
      </button>

      <BottomNav step={3} />
    </div>
  );
};

export default Register;

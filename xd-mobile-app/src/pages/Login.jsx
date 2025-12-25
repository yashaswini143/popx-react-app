import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isDisabled = email === "" || password === "";

  const handleLogin = () => {
    localStorage.setItem(
      "user",
      JSON.stringify({ email })
    );
    navigate("/profile");
  };

  return (
    <div className="login">
      <h1>
        Signin to your <br /> PopX account
      </h1>

      <div className="input-group">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        className={`login-btn ${!isDisabled ? "active" : ""}`}
        disabled={isDisabled}
        onClick={handleLogin}
      >
        Login
      </button>

      <BottomNav step={2} />
    </div>
  );
};

export default Login;

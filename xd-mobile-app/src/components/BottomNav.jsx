import { useNavigate } from "react-router-dom";

const BottomNav = ({ step }) => {
  const navigate = useNavigate();

  // Map step numbers to routes
  const stepRoutes = {
    1: "/",
    2: "/login",
    3: "/register",
    4: "/profile",
  };

  return (
    <div className="bottom-nav">
      <span onClick={() => navigate("/")}>🏠</span>
      <span onClick={() => step > 1 && navigate(stepRoutes[step - 1])}>‹</span>
      <span className="step-text">{step} of 4</span>
      <span
        onClick={() => step < 4 && navigate(stepRoutes[step + 1])}
        className={step === 4 ? "disabled" : ""}
      >
        ›
      </span>
    </div>
  );
};

export default BottomNav;

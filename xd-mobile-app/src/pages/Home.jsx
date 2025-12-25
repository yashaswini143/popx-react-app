import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Dots */}
      <div className="dots">
        <span className="dot d6">6</span>
        <span className="dot d1">1</span>
        <span className="dot d2">2</span>
        <span className="dot d3">3</span>
        <span className="dot d4">4</span>
        <span className="dot d5">5</span>
      </div>

      {/* Content */}
      <div className="home-content">
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>

        
      </div>
      <BottomNav step={1} />
    </div>
  );
};

export default Home;

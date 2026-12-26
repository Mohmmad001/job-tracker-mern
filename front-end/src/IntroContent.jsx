import "./IntroContent.css";
import jobHunt from "./assets/jobhunt.png";
import { Link } from "react-router-dom";

export default function IntroContent() {
  return (
    <div className="intro-content">
      <div className="first-section">
        <div className="title">
          Apply<span>Tracker</span>
        </div>
        <div className="descreption">
          ApplyTracker is a simple and efficient platform designed to help you manage
          your job search in one place. Keep track of your job applications,
          organize interview details, monitor application statuses, and stay
          updated on your progress throughout the hiring process. <br />
          <br /> Whether you are applying to multiple positions or preparing for
          upcoming interviews, ApplyTracker helps you stay organized and focused on
          your career goals.
        </div>

        <Link to="/login">
          <button className="login">Login</button>
        </Link>
      </div>

      <div className="second-section">
        <img src={jobHunt} alt="" />
      </div>
    </div>
  );
}

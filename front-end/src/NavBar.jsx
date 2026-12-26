import "./NavBar.css";
import logo from "./assets/logo.png";
import { useNavigate, useParams } from "react-router-dom";

export default function NavBar() {
  const navTo = useNavigate();
  const { username } = useParams();

  const logout = username ? (
    <div className="logout">
      <div className="greet-user">hello, {username}</div>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          navTo("/login");
        }}
      >
        Logout
      </button>
    </div>
  ) : null;

  return (
    <div className="nav-bar">
      <div className="brand">
        <img src={logo} alt="MH logo" />
        <div className="title">
          Jobs <span>App</span>
        </div>
      </div>
      {logout}
    </div>
  );
}

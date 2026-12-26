import "./Login.css";
import NavBar from "./NavBar";
import { Link } from "react-router-dom";
import { useState } from "react";
import Form from "./Form.jsx";

export default function Login() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login">
      <NavBar></NavBar>
      <Form
        title="Login"
        inputs={[
          { type: "text", label: "username" },
          { type: "password", label: "password" },
        ]}
        button={{ type: "submit", name: "Login" }}
        footer={
          <p>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "var(--accent)" }}>
              Register here
            </Link>
          </p>
        }
        method="POST"
        action="https://job-tracker-mern-u1ay.onrender.com/login"
        states={{
          username: {
            state: username,
            setState: setUserName,
          },
          password: {
            state: password,
            setState: setPassword,
          },
        }}
        token={true}
        navTo={"/job"}
        authJWT={true}
        username={true}
      ></Form>
    </div>
  );
}

import "./Login.css";
import NavBar from "./NavBar";
import { Link } from "react-router-dom";
import Form from "./Form.jsx";
import { useState } from "react";

export default function Register() {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="register-section">
      <NavBar></NavBar>
      <Form
        title="Register"
        inputs={[
          { label: "username", type: "text" },
          { label: "email", type: "email" },
          { label: "password", type: "password" },
        ]}
        button={{ name: "Register", type: "submit" }}
        footer={
          <p>
            Already have an account?
            <Link to="/login" style={{ color: "var(--accent)" }}>
              Sign in here
            </Link>
          </p>
        }
        action="https://job-tracker-mern-u1ay.onrender.com/register"
        method="POST"
        states={{
          username: {
            state: username,
            setState: setUserName,
          },
          password: {
            state: password,
            setState: setPassword,
          },
          email: {
            state: email,
            setState: setEmail,
          },
        }}
        token={true}
        navTo={"/job"}
        username={true}
        authJWT={true}
      ></Form>
    </div>
  );
}

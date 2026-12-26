import "./Edit.css";
import NavBar from "./NavBar";
import Form from "./Form";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Edit() {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("");
  const { id, username } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function getData() {
      const resp = await fetch(`https://job-tracker-mern-u1ay.onrender.com/api/jobs/${id}`, {
        method: "GET",
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      if (resp.status === 401) return navigate("/login");
      if (!resp.ok) return;

      const data = await resp.json();
      setCompany(data.company);
      setPosition(data.position);
      setStatus(data.status);
    }

    getData();
  }, [id, navigate]);

  return (
    <div className="edit-sec">
      <NavBar />
      <Form
        action={`https://job-tracker-mern-u1ay.onrender.com/api/jobs/${id}`}
        method="PATCH"
        inputs={[
          { label: "company", type: "text" },
          { label: "position", type: "text" },
        ]}
        CheckBox={[
          {
            label: "status",
            options: ["Pending", "Accepted", "Declined"],
            state: status,
            setState: setStatus,
          },
        ]}
        states={{
          company: { state: company, setState: setCompany },
          position: { state: position, setState: setPosition },
        }}
        button={{ name: "Submit", type: "submit" }}
        token={false}
        authJWT={true}
        navTo={-1}
      />
    </div>
  );
}

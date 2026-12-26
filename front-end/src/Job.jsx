import "./Job.css";
import NavBar from "./NavBar.jsx";
import Form from "./Form.jsx";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Job() {
  const [company, setCompany] = useState("");
  const [position, setposition] = useState("");
  const { username } = useParams();

  const [list, setList] = useState([]);

  function Addjob(newJob) {
    setList([...list, newJob]);
  }

  async function Delete(id) {
    const res = await fetch(`https://job-tracker-mern-u1ay.onrender.com/api/jobs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    console.log(res.status);
    console.log(await res.text());
    if (res.ok) {
      setList((prev) => prev.filter((job) => job._id !== id));
    }
  }

  const jobs = list.map((obj) => {
    return (
      <div className="card" key={obj._id}>
        <div className="date">
          {" "}
          {new Date(obj.createdAt).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
        <div className="position">{obj.position}</div>
        <div className="company">{obj.company}</div>

        <div className="info">
          <div className="options">
            <Link to={`/${username}/job/edit/${obj._id}`}>
              <div className="edit">edit</div>
            </Link>

            <div className="delete" onClick={() => Delete(obj._id)}>
              delete
            </div>
          </div>

          <div className="status">{obj.status}</div>
        </div>
      </div>
    );
  });

  useEffect(() => {
    async function getJobs() {
      const res = await fetch("https://job-tracker-mern-u1ay.onrender.com/api/jobs", {
        method: "GET",
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      const data = await res.json();
      setList(data);
    }

    getJobs();
  }, []);

  return (
    <div className="job">
      <NavBar />

      <Form
        title="New Job"
        inputs={[
          { label: "company", name: "company", type: "text" },
          { label: "position", name: "position", type: "text" },
        ]}
        button={{ name: "Submit", type: "submit" }}
        action="https://job-tracker-mern-u1ay.onrender.com/api/jobs/"
        method="POST"
        states={{
          company: { state: company, setState: setCompany },
          position: { state: position, setState: setposition },
        }}
        token={false}
        authJWT={true}
        onSucess={Addjob}
        navTo={`/${username}/job`}
        username={false}
      />
      <div className="job-list">{jobs}</div>
    </div>
  );
}

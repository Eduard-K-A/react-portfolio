import React from "react";
import meImage from "../assets/me.png"; // Adjust path if needed

export default function About() {
  const skills = ["HTML", "CSS", "JavaScript", "C++", "SQL", "Canva"];

  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        {/* Main Title */}

        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center mb-4">
            <img
              src={meImage}
              alt="Eduard King Anterola"
              className="img-fluid shadow rounded"
              style={{
                width: "250px",
                height: "250px",
                objectFit: "cover",
                border: "5px solid white",
                borderRadius: "10px"
              }}
            />
          </div>

          {/* Text Content */}
          <div className="col-md-8">
            <h2 className="fw-bold mb-1" style={{ color: "#1e293b" }}>
              Eduard King Anterola
            </h2>
            <h5 className="text-muted mb-4">
              Computer Science Student | Aspiring Software Engineer
            </h5>

            {/* Bio */}
            <p className="lead" style={{ lineHeight: "1.7" }}>
              I’m a 21-year-old Computer Science student from the Philippines who loves
              turning ideas into real applications. I’m currently learning full-stack
              development using HTML, CSS, JavaScript, and C++.
            </p>
            <p style={{ lineHeight: "1.7" }}>
              Outside of coding, I enjoy gaming, working out, and experimenting with tools
              that make life easier.
            </p>

            {/* Skills */}
            <h6 className="fw-bold mt-4" style={{ color: "#2563eb" }}>Skills</h6>
            <div className="mb-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="badge me-2 mb-2"
                  style={{
                    backgroundColor: "#2563eb",
                    color: "#fff",
                    padding: "8px 14px",
                    fontSize: "0.9rem",
                    borderRadius: "20px"
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Experience */}
            <h6 className="fw-bold mt-4" style={{ color: "#2563eb" }}>Experiences / Projects</h6>
            <ul style={{ paddingLeft: "1.2rem" }}>
              <li>Vibe coded a TicTacToe mobile app</li>
              <li>Developed a C++ To-Do List manager</li>
              <li>Created a Macro AutoClicker in C++</li>
            </ul>

            {/* Hobbies */}
            <h6 className="fw-bold mt-4" style={{ color: "#2563eb" }}>Hobbies</h6>
            <p>Gaming, fitness, and exploring new technologies.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

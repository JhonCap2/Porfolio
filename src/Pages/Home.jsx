import React from "react";
import "./Home.css";
import profilePic from "../imagen/jhon.jpg";

// Tecnologías
import reactLogo from "../imagen/react.png";
import pythonLogo from "../imagen/python.png";
import sqlLogo from "../imagen/sql.png";
import csharpLogo from "../imagen/csharp.png";
import jsLogo from "../imagen/javascript.png";
import bootstrapLogo from "../imagen/bustrap.png";
import cssLogo from "../imagen/css.png";
import sapLogo from "../imagen/sap1.png";
import crystalLogo from "../imagen/crystalReport.png";

// Fondo de partículas
import ParticlesBackground from "../Component/ParticlesBackground";

export default function Home() {
  return (
    <div className="home-container">
      {/* Fondo de partículas */}
      <ParticlesBackground />

      {/* Contenido encima de partículas */}
      <div className="home-content">
        <h1>Welcome, I'm Jhon Adames</h1>

        <img
          src={profilePic}
          alt="Profile of Jhon Adames"
          className="profile-img"
        />

        <p className="welcome-message">
          Hi! I'm Jhon Adames, a passionate developer eager to build creative and
          functional solutions through technology.
        </p>

        <p className="mission-statement">
          <strong>My Mission:</strong> To continuously grow as a developer,
          contribute to meaningful projects, and create software that helps people
          in their daily lives.
        </p>

        {/* Grid de información */}
        <div className="info-grid">
          <div className="info-card">
            <h3>About Me</h3>
            <p>
              Full-stack developer focused on building responsive, user-friendly web applications using React, Node.js, and MongoDB.
            </p>
          </div>

          <div className="info-card">
            <h3>Skills</h3>
            <p>
              SQL Server, C#, Python, JavaScript, React, CSS, Git, REST APIs, Figma, Agile development.
            </p>
          </div>

          <div className="info-card">
            <h3>Contact</h3>
            <p>
              Email: jhoncap22@hotmail.com<br />
              LinkedIn: www.linkedin.com/in/jhon-christopher-adames-pérez<br />
              Phone: 905-439-5767
            </p>
          </div>
        </div>

        {/* Iconos de tecnologías */}
        <div className="icons-section">
  <h2>Technologies I Work With</h2>
  <div className="icons-grid">
    {[
      { src: reactLogo, name: "React" },
      { src: pythonLogo, name: "Python" },
      { src: sqlLogo, name: "SQL Server" },
      { src: csharpLogo, name: "C#" },
      { src: jsLogo, name: "JavaScript" },
      { src: bootstrapLogo, name: "Bootstrap" },
      { src: cssLogo, name: "CSS" },
      { src: sapLogo, name: "SAP B1" },
      { src: crystalLogo, name: "Crystal Reports" }
    ].map((tech, idx) => (
      <div key={idx} className="icon-box">
        <div className="icon-wrapper">
          <img src={tech.src} alt={tech.name} />
        </div>
        <p>{tech.name}</p>
      </div>
    ))}
  </div>
</div>


          </div>
        </div>
      
  );
}

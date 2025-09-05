import React from "react";
import "./styles/style.css";

function App() {
  return (
    <div className="resume">
      {/* Header */}
      <div className="header">
        <h1>Urooj Bukhari</h1>
        <p>
          Email:{" "}
          <a href="mailto:uroojbukhari999@gmail.com">
            uroojbukhari999@gmail.com
          </a>{" "}
          | Phone: +92-300-1234567
        </p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/urooj-bukhari"
            target="_blank"
            rel="noreferrer"
          >
            Urooj Bukhari
          </a>{" "}
          | GitHub:{" "}
          <a
            href="https://github.com/uroojbukhari"
            target="_blank"
            rel="noreferrer"
          >
            github.com/uroojbukhari
          </a>
        </p>
      </div>

      {/* Education */}
      <div className="section education">
        <h2>Education</h2>
        <div className="education-item">
          <h3>MPhil in Statistics</h3>
          <p>University of Karachi</p>
          <p>Year: 2023</p>
        </div>
        <div className="education-item">
          <h3>MSc in Statistics</h3>
          <p>University of Karachi</p>
          <p>Year: 2020</p>
        </div>
        <div className="education-item">
          <h3>BSc in Statistics</h3>
          <p>University of Karachi</p>
          <p>Year: 2018</p>
        </div>
      </div>

      {/* Experience */}
      <div className="section experience">
        <h2>Experience</h2>
        <div className="experience-item">
          <h3>Research Scholar</h3>
          <p>Specialized in CAPM & Fama-French Models</p>
          <p>Comparative Analysis of Portfolio Diversification & Optimization</p>
        </div>
        <div className="experience-item">
          <h3>Teaching Assistant</h3>
          <p>Department of Statistics, University of Karachi</p>
          <p>Provided academic support in Probability, Sampling & Econometrics</p>
        </div>
      </div>

      {/* Projects */}
      <div className="section projects">
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Pet Adoption Website:</strong> A responsive website for pet
            adoption using HTML & CSS.
          </li>
          <li>
            <strong>Mini E-commerce (MiniMart):</strong> A small-scale
            e-commerce site with product listings and cart functionality using
            HTML, CSS, and JavaScript.
          </li>
          <li>
            <strong>Muslim Dating App (Muzz-like):</strong> A front-end
            prototype for a dating app using HTML, CSS, and JavaScript.
          </li>
          <li>
            <strong>Resume Builder (React.js):</strong> A React-based
            application to generate and preview resumes.
          </li>
        </ul>
      </div>

      {/* Skills */}
      <div className="section skills">
        <h2>Skills</h2>
        <ul>
          <li>Statistical Analysis</li>
          <li>Econometrics</li>
          <li>Machine Learning</li>
          <li>Time Series Analysis</li>
          <li>Portfolio Optimization</li>
          <li>React.js & Web Development</li>
          <li>Data Visualization</li>
        </ul>
      </div>

      {/* Hobbies */}
      <div className="section hobbies">
        <h2>Hobbies</h2>
        <p>Reading research papers, Web development, Teaching</p>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2025 Urooj Bukhari — All Rights Reserved</p>
      </div>
    </div>
  );
}

export default App;

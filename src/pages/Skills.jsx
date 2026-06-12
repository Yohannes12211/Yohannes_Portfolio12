import React from "react";

export default function Skills() {
  return (
    <div className="page-box">
      <span className="page-label">My Skills</span>
      <h2>Technical Expertise</h2>

      <div className="skills-grid">
        <div className="skills-category">
          <h3>Full-Stack Development</h3>
          <ul>
            <li>React & Modern JavaScript</li>
            <li>PHP & Server-Side Logic</li>
            <li>MySQL Database Architecture</li>
          </ul>
        </div>

        <div className="skills-category">
          <h3>Cybersecurity & Research</h3>
          <ul>
            <li>Web Application Penetration Testing (OWASP)</li>
            <li>Malware Analysis & Testing Environments</li>
            <li>
              Network Tunneling & Secure Deployments (Ngrok, HTTP Injector)
            </li>
          </ul>
        </div>

        <div className="skills-category">
          <h3>IT & Hardware Engineering</h3>
          <ul>
            <li>Hardware Diagnostics & System Maintenance</li>
            <li>DIY Electrical Engineering & Circuit Assembly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

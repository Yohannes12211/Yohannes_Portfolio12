import React from "react";

export default function Projects() {
  return (
    <div className="page-box">
      <span className="page-label">Projects</span>
      <h2>Recent Work</h2>

      <div className="projects-list">
        <div className="project-card">
          <h3>Web-Based Vital Event Registration System</h3>
          <p>
            Developed a comprehensive system for the Kirkos Wereda 02 office to
            streamline the registration of births, deaths, and marriages. Built
            using a full-stack approach with React, PHP, and MySQL.
          </p>
        </div>

        <div className="project-card">
          <h3>DIY Hardware Smart Incubator</h3>
          <p>
            Designed and assembled a small-scale poultry incubator. Configured a
            digital thermostat circuit utilizing a W1209 controller to monitor
            and regulate environmental conditions.
          </p>
        </div>

        <div className="project-card">
          <h3>Ethos Language and Study Center</h3>
          <p>
            Managed the branding, technical setup, and localized business
            promotion strategies for a tailored tutoring center serving primary
            education grades.
          </p>
        </div>
      </div>
    </div>
  );
}

import React from "react";

export default function Services() {
  return (
    <div className="page-box">
      <span className="page-label">Services</span>
      <h2>What I Offer</h2>

      <div className="services-container">
        <div className="service-item">
          <h3>Full-Stack Web Applications</h3>
          <p>
            Building secure, scalable, and dynamic web solutions tailored to
            corporate or administrative needs.
          </p>
        </div>

        <div className="service-item">
          <h3>Penetration Testing & Auditing</h3>
          <p>
            Evaluating system defenses, assessing OWASP vulnerabilities, and
            testing network application security configs.
          </p>
        </div>

        <div className="service-item">
          <h3>IT Infrastructure & Hardware Support</h3>
          <p>
            Diagnosing system assembly bottlenecks, setting up local testing
            servers, and hardware troubleshooting.
          </p>
        </div>

        <div className="service-item">
          <h3>Technical Instruction & Consultation</h3>
          <p>
            Leveraging over a decade of instructional experience to provide
            precise technical training and educational strategy.
          </p>
        </div>
      </div>
    </div>
  );
}

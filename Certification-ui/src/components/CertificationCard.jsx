
import React from "react";

export default function CertificationCard({ cert }) {
  const handleDownload = () => {
    alert(`Downloading certificate: ${cert.name}`);
  };

  return (
    <div className="card">
      <h2>{cert.name}</h2>

      <p>
        <strong>Issue Date:</strong> {cert.issueDate}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span className={cert.status === "Completed" ? "status done" : "status progress"}>
          {cert.status}
        </span>
      </p>

      <button onClick={handleDownload}>Download Certificate</button>
    </div>
  );
}

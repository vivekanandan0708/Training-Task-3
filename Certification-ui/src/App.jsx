
import React, { useState } from "react";
import { certifications } from "./data/certifications";
import CertificationCard from "./components/CertificationCard";

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = certifications.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>🎓 Certification Portal</h1>

        <input
          type="text"
          placeholder="Search certifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <div className="grid">
        {filtered.map((cert) => (
          <CertificationCard key={cert.id} cert={cert} />
        ))}
      </div>
    </div>
  );
}

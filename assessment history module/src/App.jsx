import React, { useState } from "react";
import { assessments } from "./data/mockData";

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = assessments.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="header">
        <h1>📊 Assessment History</h1>
        <p>View all your completed assessments in one place</p>
      </div>

      <div className="card">

        <div className="top-bar">
          <input
            className="search"
            type="text"
            placeholder="Search assessments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="count">
            Total: <span>{filtered.length}</span>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Assessment Name</th>
                <th>Date</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td className="name">{a.name}</td>
                  <td>{a.date}</td>
                  <td>
                    <span className="score">{a.score}%</span>
                  </td>
                  <td>
                    <span className={`badge ${a.status.toLowerCase()}`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from "react";

function XTable() {
  const [data, setData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" },
  ]);

  const sortByDate = () => {
    const sorted = [...data].sort((a, b) => {
      if (a.date === b.date) {
        return b.views - a.views; // if same date, higher views first
      }
      return new Date(b.date) - new Date(a.date); // latest first
    });
    setData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...data].sort((a, b) => {
      if (a.views === b.views) {
        return new Date(b.date) - new Date(a.date); // if same views, latest date first
      }
      return b.views - a.views; // higher views first
    });
    setData(sorted);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Date and Views Table</h1>

      <div style={{ marginBottom: "10px"}}>
        <button onClick={sortByDate}  style={{ width: "110px", height: "28px" }}>
          Sort by Date
        </button>
        <button onClick={sortByViews}  style={{ width: "110px", height: "28px" }}>Sort by Views</button>
      </div>

      <table  cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.date}</td>
              <td>{row.views}</td>
              <td>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default XTable;

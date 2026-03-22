import React, { useState } from 'react';
import { travelData } from './travelData';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Unique states & categories
  const states = [...new Set(travelData.map(item => item["State"]))];
  const categories = [...new Set(travelData.map(item => item["Category"]))];

  // Filtering logic
  const filteredData = travelData.filter(item => {
    return (
      item["Destination Name"].toLowerCase().includes(search.trim().toLowerCase()) &&
      (stateFilter === '' || item["State"] === stateFilter) &&
      (categoryFilter === '' || item["Category"] === categoryFilter)
    );
  });

  return (
    <>
      {/* Navbar */}
      <div className="navbar">
        <h2>🌍 Travel Guide</h2>
        <div className="nav-links">
          <span>Home</span>
          <span>About</span>
        </div>
      </div>

      {/* Header */}
      <div className="header">
        <h1>Explore India</h1>
      </div>

      {/* Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
          <option value="">All States</option>
          {states.map((state, index) => (
            <option key={index}>{state}</option>
          ))}
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat, index) => (
            <option key={index}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="container">
        <div className="card-grid">

          {filteredData.length > 0 ? (
            filteredData.map((item) => (

              <div className="card fade-in" key={item["Destination Name"]}>

                {/* ✅ FIXED IMAGE */}
                <img
                  src={item.Images[0]}
                  alt={item["Destination Name"]}
                  className="card-img"
                />

                <div className="card-body">
                  <h2 className="card-title">{item["Destination Name"]}</h2>

                  <p><strong>State:</strong> {item["State"]}</p>
                  <p><strong>Category:</strong> {item["Category"]}</p>
                  <p><strong>Attraction:</strong> {item["Popular Attraction"]}</p>

                  <span className={`badge ${item.Accessibility.toLowerCase()}`}>
                    {item.Accessibility}
                  </span>

                  <p><strong>Airport:</strong> {item["Nearest Airport"]}</p>
                  <p><strong>Railway:</strong> {item["Nearest Railway Station"]}</p>
                </div>

              </div>

            ))
          ) : (
            <p className="no-data">No results found</p>
          )}

        </div>
      </div>
    </>
  );
}

export default App;

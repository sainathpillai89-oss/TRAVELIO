import React, { useState } from 'react';
import { travelData } from './travelData';
import './App.css';

function App() {
  // --- 1. STATES ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  
  // NEW: State to switch between 'home' and 'about'
  const [view, setView] = useState('home');

  // --- 2. LOGIC ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "123") {
      setIsLoggedIn(true);
      setError("");
    } else {
      setError("Invalid Credentials! Try admin / 123");
    }
  };

  const states = [...new Set(travelData.map(item => item["State"]))];

  const filteredData = travelData.filter(item => {
    return (
      item["Destination Name"].toLowerCase().includes(search.trim().toLowerCase()) &&
      (stateFilter === '' || item["State"] === stateFilter) 
    );
  });

  // --- 3. LOGIN VIEW ---
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h2>Travelio</h2>
          <p>Please log in to explore destinations</p>
          <form onSubmit={handleLogin}>
            {error && <div className="error-box">{error}</div>}
            <input 
              type="text" 
              placeholder="Username" 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
            <input 
              type="password" 
              placeholder="Password" 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <button type="submit" className="login-btn">Login</button>
          </form>
          <p className="hint">Hint: admin / 123</p>
        </div>
      </div>
    );
  }

  // --- 4. THE MAIN APP VIEW ---
  return (
    <div className="main-app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <span className="nav-logo" onClick={() => setView('home')} style={{cursor:'pointer'}}>
            Travelio :- TravelIndia
          </span>
          <div className="nav-right">
            <span className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>Home</span>
            <span className={`nav-link ${view === 'about' ? 'active' : ''}`} onClick={() => setView('about')}>About</span>
            <button className="logout-link" onClick={() => setIsLoggedIn(false)}>Logout</button>
          </div>
        </div>
      </nav>

      {/* --- CONDITIONAL RENDERING: ABOUT vs HOME --- */}
      {view === 'about' ? (
        <section className="about-section fade-in">
          <div className="container">
            <div className="about-card">
              <h1>About Travelio</h1>
              <p className="lead">Your ultimate digital companion for exploring the diverse landscapes of India.</p>
              <div className="about-grid">
                <div className="about-item">
                  <h3>Our Mission</h3>
                  <p>To provide travelers with accurate, data-driven insights into India's most iconic and hidden destinations, making trip planning seamless and accessible.</p>
                </div>
                <div className="about-item">
                  <h3>What We Offer</h3>
                  <ul>
                    <li>Comprehensive dataset of Indian landmarks.</li>
                    <li>Real-time filtering by state and destination.</li>
                    <li>Crucial transportation info (Airports & Railways).</li>
                    <li>Accessibility ratings for inclusive travel.</li>
                  </ul>
                </div>
              </div>
              <button className="login-btn" onClick={() => setView('home')} style={{width: '200px', marginTop: '20px'}}>
                Back to Destinations
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Hero Section */}
          <header className="hero">
            <h1>Explore the Beauty of India</h1>
            <p>Discover hidden gems across every state</p>
          </header>

          {/* Filter Controls */}
          <section className="controls-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="filter-dropdowns">
              <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                <option value="">All States</option>
                {states.map((s, i) => <option key={i} value={s}>{s}</option>)}
              </select>
            </div>
          </section>

          {/* Result Grid */}
          <main className="container">
            <div className="card-grid">
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <div className="card fade-in" key={index}>
                    <div className="img-container">
                        <img
                            src={item.Images && item.Images[0] ? item.Images[0] : `https://picsum.photos/seed/${index}/400/250`}
                            alt={item["Destination Name"]}
                            className="card-img"
                        />
                    </div>
                    <div className="card-body">
                      <h3 className="card-title">{item["Destination Name"]}</h3>
                      <p className="location-text">📍 {item["State"]}</p>
                      <p className="description"><strong>Top Attraction:</strong> {item["Popular Attraction"]}</p>
                      <p className="info-text"><strong>Nearest Airport:</strong> {item["Nearest Airport"]}</p>
                      <p className="info-text"><strong>Nearest Railway:</strong> {item["Nearest Railway Station"]}</p>
                      <p className="info-text"><strong>Category:</strong> {item["Category"]}</p>
                                      
                      <div className={`access-badge ${item.Accessibility?.toLowerCase()}`}>
                        {item.Accessibility} Access
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <h3>No destinations found for "{search}"</h3>
                  <p>Try adjusting your filters or search terms.</p>
                </div>
              )}
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default App;
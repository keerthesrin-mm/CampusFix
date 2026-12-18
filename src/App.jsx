import './App.css';

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>CampusFix<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      <main className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">SMART CAMPUS MANAGEMENT</p>

          <h1>
            A Better Campus
            <br />
            Starts With <span>Us.</span>
          </h1>

          <p className="description">
            Report campus issues, track their progress,
            and help make your college a better place
            for everyone.
          </p>

          <button className="report-btn">
            Report an Issue →
          </button>
        </div>

        <div className="hero-card">
          <div className="card-icon">✓</div>
          <h3>Your Campus, Improved.</h3>
          <p>Every issue matters. Every solution counts.</p>
          <div className="status">
            <span></span> Making campus life better
          </div>
        </div>
      </main>

      <section className="features" id="features">
        <h2>How CampusFix Works</h2>
        <p>Simple steps. Better campus.</p>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>01. Report</h3>
            <p>Submit campus problems easily.</p>
          </div>

          <div className="feature-card">
            <h3>02. Track</h3>
            <p>Follow your complaint status.</p>
          </div>

          <div className="feature-card">
            <h3>03. Resolve</h3>
            <p>Help create a better campus.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;

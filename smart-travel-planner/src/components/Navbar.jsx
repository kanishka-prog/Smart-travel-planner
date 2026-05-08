import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <>
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">TravelWithMe</span>
        </div>

        {/* Nav Links */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/">Explore</Link></li>
          <li><Link to="/planner">Trip Planner</Link></li>
          <li><Link to="/weather">Weather</Link></li>
        </ul>

        {/* Search Bar */}
        <div className="searchbar">
          <input type="text" placeholder="Search destinations..." />
          <button className="search-btn">🔍</button>
        </div>

        {/* Login / Logout */}
        <div className="actions">
          {isLoggedIn ? (
            <button className="btn-logout" onClick={() => setIsLoggedIn(false)}>
              Logout
            </button>
          ) : (
            <>
              <button className="btn-login" onClick={() => setShowLogin(true)}>
                Login
              </button>
              <button className="btn-signup" onClick={() => setShowSignup(true)}>
                Signup
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Login</h3>
            <input type="email" placeholder="Email" />
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
              />
              <button className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
            <button className="btn-submit" onClick={() => { setIsLoggedIn(true); setShowLogin(false) }}>
              Login
            </button>
            <button className="btn-close" onClick={() => setShowLogin(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignup && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Sign Up</h3>
            <input type="text" placeholder="Username" />
            <input type="email" placeholder="Email" />
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
              />
              <button className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
            <button className="btn-submit" onClick={() => { setIsLoggedIn(true); setShowSignup(false) }}>
              Register
            </button>
            <button className="btn-close" onClick={() => setShowSignup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
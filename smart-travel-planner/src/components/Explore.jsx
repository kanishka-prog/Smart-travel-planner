import { useState } from 'react'
import { DESTINATIONS } from '../data/destinations'
import './Explore.css'

const Explore = () => {
  const [search, setSearch] = useState('')
  const [budgetFilter, setBudgetFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  // Filter logic
  const filtered = DESTINATIONS.filter(dest => {
    const matchSearch = dest.name.toLowerCase().includes(search.toLowerCase())
    const matchBudget = budgetFilter === '' || dest.budget === budgetFilter
    const matchType = typeFilter === '' || dest.type === typeFilter
    return matchSearch && matchBudget && matchType
  })

  return (
    <section className="explore" id="Explore">
      <h2 className="explore-title">🌏 Explore Destinations</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search destinations..."
          className="filter-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={budgetFilter}
          onChange={e => setBudgetFilter(e.target.value)}
        >
          <option value="">All Budgets</option>
          <option value="budget">Budget (Under ₹60k)</option>
          <option value="mid">Mid-Range (₹60k–₹1.2L)</option>
          <option value="luxury">Luxury (₹1.2L+)</option>
        </select>

        <select
          className="filter-select"
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="beach">Beach</option>
          <option value="adventure">Adventure</option>
          <option value="culture">Culture</option>
          <option value="city">City</option>
          <option value="nature">Nature</option>
        </select>
      </div>

      {/* Results count */}
      <p className="results-count">{filtered.length} destinations found</p>

      {/* Grid */}
      <div className="explore-grid">
        {filtered.map(dest => (
          <div className="dest-card" key={dest.id}>

            {/* Emoji Image Area */}
            <div className="dest-emoji">
              <span>{dest.emoji}</span>
              <div className="dest-rating">⭐ {dest.rating}</div>
            </div>

            {/* Card Content */}
            <div className="card-content">
              <h3>{dest.name}</h3>

              <div className="card-meta">
                <span>📅 {dest.days} days</span>
                <span>💰 ₹{dest.price.toLocaleString('en-IN')}</span>
              </div>

              <div className="card-tags">
                {dest.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <p className="dest-desc">{dest.desc}</p>

              <button className="explore-btn">View Details ➜</button>
            </div>
          </div>
        ))}
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <div className="no-results">
          <p>😕 No destinations found. Try different filters!</p>
        </div>
      )}
    </section>
  )
}

export default Explore
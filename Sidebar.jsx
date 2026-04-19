import React, { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';

const COMMON_LOCATIONS = [
  'Bengaluru, India',
  'Mumbai, India',
  'Delhi, India',
  'Hyderabad, India',
  'Pune, India',
  'Chennai, India',
  'San Francisco, CA, USA',
  'New York, NY, USA',
  'Austin, TX, USA',
  'Seattle, WA, USA',
  'London, United Kingdom',
  'Berlin, Germany',
  'Munich, Germany',
  'Toronto, ON, Canada',
  'Vancouver, BC, Canada',
  'Sydney, Australia',
  'Melbourne, Australia',
  'Singapore, Singapore',
  'Remote, Worldwide',
  'Remote, USA',
  'Remote, Europe',
  'Remote, Asia'
];

export default function Sidebar({ filters, setFilters, onScrape }) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleLocationChange = (e) => {
    const val = e.target.value;
    setFilters(prev => ({ ...prev, location: val }));
    
    if (val.trim().length > 0) {
      const matches = COMMON_LOCATIONS.filter(loc => 
        loc.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(matches);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (loc) => {
    setFilters(prev => ({ ...prev, location: loc }));
    setShowSuggestions(false);
  };

  return (
    <aside className="sidebar glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <h2 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem' }}>Filter Jobs</h2>
      
      <div className="filter-group">
        <label className="filter-label">Time Posted</label>
        <select 
          className="glass-select" 
          name="time" 
          value={filters.time}
          onChange={handleChange}
        >
          <option value="last_24_hours">Last 24 Hours</option>
          <option value="last_week">Last Week</option>
          <option value="last_month">Last Month</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Skills</label>
        <input 
          type="text" 
          className="glass-input" 
          name="skills" 
          placeholder="e.g. React, Node.js"
          value={filters.skills}
          onChange={handleChange}
        />
      </div>

      <div className="filter-group" ref={wrapperRef} style={{ position: 'relative' }}>
        <label className="filter-label">Location</label>
        <input 
          type="text" 
          className="glass-input" 
          name="location" 
          placeholder="e.g. Bengaluru, India"
          value={filters.location}
          onChange={handleLocationChange}
          onFocus={() => { if(filters.location && suggestions.length > 0) setShowSuggestions(true); }}
        />
        
        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions-dropdown">
            {suggestions.map((loc, idx) => (
              <li 
                key={idx} 
                onClick={() => handleSelectSuggestion(loc)}
                className="suggestion-item"
              >
                {loc}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button className="glass-button" onClick={onScrape} style={{ marginTop: '1rem', width: '100%' }}>
        <Search size={18} /> Scrape Jobs
      </button>
    </aside>
  );
}

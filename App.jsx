import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import './App.css';
import Sidebar from './components/Sidebar';
import JobCard from './components/JobCard';

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState({
    time: 'last_month',
    skills: '',
    location: ''
  });

  const handleScrape = async () => {
    setLoading(true);
    setHasSearched(false);
    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(filters)
      });
      const data = await response.json();
      if (data.success) {
        setJobs(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    }
    setHasSearched(true);
    setLoading(false);
  };

  const handleDailyScrape = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/scraper/daily', {
        method: 'POST'
      });
      const data = await response.json();
      if (data.success) {
        setJobs(data.data);
      }
    } catch (error) {
      console.error('Failed to perform daily scrape:', error);
    }
    setHasSearched(true);
    setLoading(false);
  };

  return (
    <div className="app-container">
      <div className="bg-orb" style={{ top: '-10%', left: '-10%', width: '600px', height: '600px', background: '#a5b4fc', opacity: '0.4' }}></div>
      <div className="bg-orb" style={{ bottom: '-20%', right: '-10%', width: '700px', height: '700px', background: '#93c5fd', opacity: '0.3', animationDelay: '3s' }}></div>
      <div className="bg-orb" style={{ top: '40%', left: '30%', width: '500px', height: '500px', background: '#fbcfe8', opacity: '0.3', animationDelay: '5s' }}></div>
      
      <header className="header animate-fade-in">
        <div className="logo-text">JobScrape AI</div>
        <button className="glass-button" onClick={handleDailyScrape}>
          <Zap size={18} color="white" fill="white" /> Daily Fresh Scrape
        </button>
      </header>

      <main className="main-layout">
        <Sidebar filters={filters} setFilters={setFilters} onScrape={handleScrape} />
        
        <div className="job-list">
          {loading ? (
            <div className="loading-container glass-panel animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="spinner"></div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Initiating scraping engine...</p>
            </div>
          ) : (
            jobs.length > 0 ? (
              jobs.map((job, index) => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  style={{ animationDelay: `${(index % 5) * 0.1 + 0.2}s` }} 
                />
              ))
            ) : hasSearched ? (
              <div className="glass-panel animate-fade-in" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <h2 style={{ color: 'var(--tertiary)' }}>0 Jobs Found</h2>
                <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>There are currently no real-time live jobs matching your exact filters ("{filters.skills || 'All Skills'}" with location "{filters.location || 'Anywhere'}"). Try loosening your search terms!</p>
              </div>
            ) : (
              <div className="glass-panel animate-fade-in" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                <h2>Ready to scrape</h2>
                <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>Use the filters on the left and click "Scrape Jobs" to find tailored opportunities, or hit "Daily Fresh Scrape" to instantly pull the freshest jobs posted across the web.</p>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

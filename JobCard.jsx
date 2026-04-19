import React from 'react';
import { MapPin, Clock, Building, ExternalLink } from 'lucide-react';

export default function JobCard({ job, style }) {
  return (
    <div className="job-card glass-panel animate-fade-in" style={style}>
      <div className="job-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <div className="job-company">
            <Building size={16} /> {job.company}
          </div>
        </div>
      </div>
      
      <div className="job-meta">
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <MapPin size={14} /> {job.location}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={14} /> {job.postedTime}
        </span>
      </div>
      
      <p className="job-description">{job.description}</p>
      
      <div className="job-skills">
        {job.skills.map((skill, i) => (
          <span key={i} className="skill-tag" style={{ animationDelay: `${i * 0.1}s` }}>{skill}</span>
        ))}
      </div>
      
      <div className="job-footer">
        <span className="platform-badge">
          {job.platform}
        </span>
        <a 
          href={job.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ textDecoration: 'none' }}
        >
          <button className="glass-button secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            Apply <ExternalLink size={14} />
          </button>
        </a>
      </div>
    </div>
  );
}

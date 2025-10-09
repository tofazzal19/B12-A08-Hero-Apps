// src/pages/Apps.jsx
import React, { useState, useEffect } from 'react';
import { appsData } from '../data/appsData';
import AppCard from '../components/AppCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Apps = () => {
  const [apps, setApps] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setApps(appsData);
      setFilteredApps(appsData);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let results = apps.filter(app =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortOrder === 'high-low') {
      results.sort((a, b) => b.downloads - a.downloads);
    } else if (sortOrder === 'low-high') {
      results.sort((a, b) => a.downloads - b.downloads);
    }

    setFilteredApps(results);
  }, [searchTerm, sortOrder, apps]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSort = (e) => {
    setSortOrder(e.target.value);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="apps-page">
      <div className="container">
        {/* Title Section */}
        <div className="page-header">
          <h1>All Apps</h1>
          <p>Discover amazing productivity applications</p>
        </div>

        {/* Search and Controls */}
        <div className="apps-controls">
          <div className="apps-count">
            <span>{filteredApps.length} Apps Found</span>
          </div>
          
          <div className="controls-right">
            <select 
              className="sort-select" 
              value={sortOrder} 
              onChange={handleSort}
            >
              <option value="">Sort by Downloads</option>
              <option value="high-low">High - Low</option>
              <option value="low-high">Low - High</option>
            </select>
            
            <input
              type="text"
              placeholder="Search apps..."
              className="search-input"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
        </div>

        {/* Apps Grid */}
        {filteredApps.length > 0 ? (
          <div className="apps-grid">
            {filteredApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className="no-apps-found">
            <h3>No Apps Found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
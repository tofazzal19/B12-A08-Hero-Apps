// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { appsData } from '../data/appsData';
import AppCard from '../components/AppCard';
import LoadingSpinner from '../components/LoadingSpinner';
import imageMob from '../assets/hero.png'
import { FaGooglePlay } from "react-icons/fa6";
import { FaAppStoreIos } from "react-icons/fa";
const Home = () => {
  const [loading, setLoading] = useState(true);
  const [featuredApps, setFeaturedApps] = useState([]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const sortedApps = [...appsData]
        .sort((a, b) => b.downloads - a.downloads)
        .slice(0, 8);
      setFeaturedApps(sortedApps);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="home">
      {/* Banner Section */}
      <section className="banner ">
        <div className="container">
          <div className="banner-content ">
            <h1>We Build <br/><span className='text-blue' >Productive</span> Apps</h1>
            <p>
              At HERO.IO, we craft innovative apps designed to make everyday life simpler, 
              smarter, and more exciting. Our goal is to turn your ideas into digital 
              experiences that truly make an impact.
            </p>
            <div className="banner-buttons">
              
              <a 
                href="https://play.google.com/store" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FaGooglePlay />  Play Store
              </a>
              
              <a 
                href="https://www.apple.com/app-store/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FaAppStoreIos />  App Store
              </a>
              
            </div>
          </div>
        </div>
        <div className='banner-image'>
          <img src={imageMob} alt="" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className='stat-title'>
          <h1 >Trusted By Millions, Built For You</h1>
        </div>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card stat-card-1">
              <h3>Total Downloads</h3>
              <div className="stat-number">29.6M</div>
              <p>21% More Than Last Month</p>
            </div>
            <div className="stat-card stat-card-2">
              <h3>Total Reviews</h3>
              <div className="stat-number">906K</div>
              <p>45% More Than Last Month</p>
            </div>
            <div className="stat-card stat-card-3">
              <h3>Active Apps</h3>
              <div className="stat-number">132+</div>
              <p>31 More Yet Launch</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Apps Section */}
      <section className="trending-apps">
        <div className="container">
          <div className="section-header">
            <h2>Trending Apps</h2>
            <p>Explore All Trending Apps on the Market developed by us</p>
          </div>
          
          <div className="apps-grid">
            {featuredApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          
          <div className="section-footer">
            <Link to="/apps" className="btn btn-outline">
              Show All
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
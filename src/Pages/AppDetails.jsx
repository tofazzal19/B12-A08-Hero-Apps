// src/pages/AppDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';
import { appsData } from '../data/appsData';
import LoadingSpinner from '../components/LoadingSpinner';

const AppDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const foundApp = appsData.find(a => a.id === parseInt(id));
      if (foundApp) {
        setApp(foundApp);
        
        // Check if app is installed
        const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
        setIsInstalled(installedApps.some(installedApp => installedApp.id === foundApp.id));
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  const handleInstall = () => {
    if (!app) return;

    const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
    
    if (!installedApps.some(installedApp => installedApp.id === app.id)) {
      installedApps.push(app);
      localStorage.setItem('installedApps', JSON.stringify(installedApps));
      setIsInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!app) {
    return (
      <div className="error-page">
        <div className="container">
          <div className="error-content">
            <h2>NOT FOUND</h2>
            <h3>OPPS!! APP NOT FOUND</h3>
            <p>The App you are requesting is not found on our system. please try another apps</p>
            <button onClick={() => navigate('/apps')} className="btn btn-primary">
              Go Back!
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const chartData = app.ratings.map(rating => ({
    name: rating.name,
    count: rating.count
  }));

  return (
    <div className="app-details">
      <div className="container">
        {/* App Header */}
        <div className="app-header">
          <div className="app-image">
            <img src={app.image} alt={app.title} />
          </div>
          
          <div className="app-info">
            <h1>{app.title}</h1>
            <p className="company-name">Developed by {app.companyName}</p>
            
            <div className="app-stats">
              <div className="stat">
                <h3>Downloads</h3>
                <p>{(app.downloads / 1000000).toFixed(1)}M</p>
              </div>
              <div className="stat">
                <h3>Average Ratings</h3>
                <p>{app.ratingAvg}/5</p>
              </div>
              <div className="stat">
                <h3>Total Reviews</h3>
                <p>{app.reviews.toLocaleString()}</p>
              </div>
            </div>

            <button
              className={`install-btn ${isInstalled ? 'installed' : ''}`}
              onClick={handleInstall}
              disabled={isInstalled}
            >
              {isInstalled ? 'Installed' : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>

        {/* Ratings Chart */}
        <div className="ratings-section">
          <h2>Ratings</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Description */}
        <div className="description-section">
          <h2>Description</h2>
          <div className="description-content">
            <p>{app.description}</p>
            
            <h3>Key Features:</h3>
            <ul>
              <li>Customizable work and break intervals</li>
              <li>Detailed statistics and progress tracking</li>
              <li>Minimal and calming design</li>
              <li>Task list integration with timers</li>
              <li>Built-in analytics and insights</li>
              <li>Background sounds for focus</li>
              <li>Motivational streaks and achievements</li>
            </ul>

            <p>
              For people who struggle with procrastination, the app provides motivational 
              streaks and achievements. Completing multiple Pomodoro sessions unlocks 
              milestones, giving a sense of accomplishment. This gamified approach makes 
              focusing more engaging and less like a chore.
            </p>

            <p>
              Whether you're studying for exams, coding, writing, or handling office work, 
              the app adapts to your routine. By combining focus tracking, task management, 
              and motivational tools, this Pomodoro app ensures that you not only work 
              harder but also smarter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
// src/components/AppCard.jsx
import { Link } from 'react-router-dom';

const AppCard = ({ app }) => {
  return (
    <Link to={`/app/${app.id}`} className="app-card">
      <div className="app-card-image">
        <img src={app.image} alt={app.title} />
      </div>
      <div className="app-card-content">
        <h3>{app.title}</h3>
        <div className="app-card-meta">
          <span>⬇️ {(app.downloads / 1000000).toFixed(1)}M</span>
          <span>⭐ {app.ratingAvg}</span>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
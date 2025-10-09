// src/pages/ErrorPage.jsx
import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="error-page">
      <div className="container">
        <div className="error-content">
          <h2>NOT FOUND</h2>
          <h3>OPPS!! PAGE NOT FOUND</h3>
          <p>The page you are looking for is not found on our system. Please try another page.</p>
          <Link to="/" className="btn btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
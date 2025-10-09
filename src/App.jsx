// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Pages/Home';
import Apps from './Pages/Apps';
import AppDetails from './Pages/AppDetails';
import Installation from './Pages/Installation';
import ErrorPage from './Pages/ErorrPage';
import LoadingProvider from './contexts/LoadingContext';
import './App.css';

function App() {
  return (
    <LoadingProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/apps" element={<Apps />} />
              <Route path="/app/:id" element={<AppDetails />} />
              <Route path="/installation" element={<Installation />} />
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer
            position="bottom-right"
            autoClose={5173}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </LoadingProvider>
  );
}

export default App;

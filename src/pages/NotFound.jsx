import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaSearch, FaExclamationTriangle } from 'react-icons/fa'
import { setPageTitle } from '../utils/seo'

function NotFound() {
  useEffect(() => {
    setPageTitle('*', 'Page Not Found')
  }, [])

  return (
    <div className="not-found-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8 text-center">
            <div className="error-icon mb-4">
              <FaExclamationTriangle size={64} className="text-warning" />
            </div>
            
            <h1 className="display-4 fw-bold text-muted mb-3">404</h1>
            <h2 className="h3 mb-4">Page Not Found</h2>
            
            <p className="text-muted mb-4 lead">
              Sorry, we couldn't find the page you're looking for. The page might have been moved, 
              deleted, or you entered an incorrect URL.
            </p>

            <div className="suggestions mb-5">
              <h5 className="mb-3">Here are some helpful links:</h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <Link to="/" className="card text-decoration-none h-100">
                    <div className="card-body">
                      <FaHome className="text-accent mb-2" />
                      <h6 className="mb-0">Home</h6>
                    </div>
                  </Link>
                </div>
                <div className="col-md-4">
                  <Link to="/matches" className="card text-decoration-none h-100">
                    <div className="card-body">
                      <FaSearch className="text-accent mb-2" />
                      <h6 className="mb-0">Matches</h6>
                    </div>
                  </Link>
                </div>
                <div className="col-md-4">
                  <Link to="/teams" className="card text-decoration-none h-100">
                    <div className="card-body">
                      <FaSearch className="text-accent mb-2" />
                      <h6 className="mb-0">Teams</h6>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <Link to="/" className="btn btn-primary btn-lg me-3">
                <FaHome className="me-2" />
                Go Home
              </Link>
              <button 
                className="btn btn-outline-secondary btn-lg"
                onClick={() => window.history.back()}
              >
                Go Back
              </button>
            </div>

            <div className="mt-5">
              <p className="text-muted small">
                If you believe this is an error, please contact support or try again later.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
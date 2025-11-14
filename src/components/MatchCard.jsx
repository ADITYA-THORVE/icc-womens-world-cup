import { Link } from 'react-router-dom'
import { FaCalendar, FaMapMarkerAlt, FaTrophy } from 'react-icons/fa'
import { formatMatchDate } from '../utils/date'
import './MatchCard.css'

function MatchCard({ match }) {
  const {
    id,
    team1,
    team2,
    date,
    venue,
    result,
    status
  } = match

  const isUpcoming = status === 'upcoming'
  const isLive = status === 'live'
  const isCompleted = status === 'completed'

  return (
    <div className="match-card card h-100 shadow-sm">
      <div className="card-body">
        {/* Match Status Badge */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <span className={`badge ${isUpcoming ? 'bg-primary' : isLive ? 'bg-danger' : 'bg-success'}`}>
            {isUpcoming ? 'Upcoming' : isLive ? 'Live' : 'Completed'}
          </span>
          {isCompleted && result.winner && (
            <FaTrophy className="text-warning" title="Match completed" />
          )}
        </div>

        {/* Teams */}
        <div className="teams-section text-center mb-3">
          <div className="team-row d-flex align-items-center justify-content-between mb-2">
            <div className="team text-end" style={{ flex: 1 }}>
              <h6 className="mb-0 fw-bold">{team1.name}</h6>
              {team1.score && (
                <small className="text-muted">{team1.score}</small>
              )}
            </div>
            
            <div className="vs-text mx-3">
              <span className="badge bg-secondary">VS</span>
            </div>
            
            <div className="team text-start" style={{ flex: 1 }}>
              <h6 className="mb-0 fw-bold">{team2.name}</h6>
              {team2.score && (
                <small className="text-muted">{team2.score}</small>
              )}
            </div>
          </div>
        </div>

        {/* Match Info */}
        <div className="match-info">
          <div className="d-flex align-items-center text-muted small mb-2">
            <FaCalendar className="me-2" />
            <span>{formatMatchDate(date)}</span>
          </div>
          <div className="d-flex align-items-center text-muted small mb-3">
            <FaMapMarkerAlt className="me-2" />
            <span>{venue}</span>
          </div>
        </div>

        {/* Result */}
        {isCompleted && result.winner && (
          <div className="result-section text-center">
            <p className="mb-1 small fw-bold text-success">
              {result.winner} won by {result.margin}
            </p>
            {result.playerOfMatch && (
              <p className="mb-0 small text-muted">
                Player of the Match: {result.playerOfMatch}
              </p>
            )}
          </div>
        )}

        {isUpcoming && (
          <div className="upcoming-section text-center">
            <p className="mb-0 small text-muted">
              Match starts at {new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        )}

        {isLive && (
          <div className="live-section text-center">
            <div className="d-flex align-items-center justify-content-center">
              <span className="live-dot me-2"></span>
              <p className="mb-0 small text-danger fw-bold">LIVE NOW</p>
            </div>
          </div>
        )}
      </div>

      <div className="card-footer bg-transparent border-top-0 pt-0">
        <Link 
          to={`/matches/${id}`}
          className="btn btn-outline-primary btn-sm w-100"
        >
          {isUpcoming ? 'View Details' : isLive ? 'Follow Live' : 'Match Summary'}
        </Link>
      </div>
    </div>
  )
}

export default MatchCard
import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  FaCalendar, 
  FaMapMarkerAlt, 
  FaTrophy, 
  FaStar, 
  FaArrowLeft,
  FaExternalLinkAlt,
  FaImage,
  FaVideo
} from 'react-icons/fa'
import matchesData from '../data/matches.json'
import VideoPlayer from '../components/VideoPlayer'
import Modal from '../components/Modal'
import { setPageTitle } from '../utils/seo'
import { formatMatchDate, formatDetailedDate } from '../utils/date'

function MatchDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [match, setMatch] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  useEffect(() => {
    const foundMatch = matchesData.matches.find(m => m.id === parseInt(id))
    if (foundMatch) {
      setMatch(foundMatch)
      setPageTitle(`/matches/${id}`, `${foundMatch.team1.name} vs ${foundMatch.team2.name}`)
    }
  }, [id])

  if (!match) {
    return (
      <div className="match-detail-page py-5">
        <div className="container">
          <div className="text-center py-5">
            <h2>Match not found</h2>
            <p className="text-muted mb-4">The requested match could not be found.</p>
            <Link to="/matches" className="btn btn-primary">
              Back to Matches
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const {
    team1,
    team2,
    date,
    venue,
    status,
    result,
    story,
    turningPoint,
    playerOfMatch,
    highlights,
    scorecard,
    photoUrls = [] ,
    videoUrl
  } = match

  const isCompleted = status === 'completed'
  const isUpcoming = status === 'upcoming'
  const isLive = status === 'live'

  return (
    <div className="match-detail-page py-5">
      <div className="container">
        {/* Back Button */}
        <div className="row mb-4">
          <div className="col">
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate(-1)}
            >
              <FaArrowLeft className="me-2" />
              Back to Matches
            </button>
          </div>
        </div>

        {/* Match Header */}
        <div className="row mb-5">
          <div className="col">
            <div className="card bg-light">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-4 text-center text-md-end">
                    <h3 className="fw-bold">{team1.name}</h3>
                    {team1.score && (
                      <p className="h5 text-muted mb-0">{team1.score}</p>
                    )}
                  </div>
                  
                  <div className="col-md-4 text-center my-3 my-md-0">
                    <div className="vs-section">
                      <span className="badge bg-primary fs-6">VS</span>
                      <div className="mt-2">
                        <span className={`badge ${
                          isUpcoming ? 'bg-warning' : 
                          isLive ? 'bg-danger' : 
                          'bg-success'
                        }`}>
                          {isUpcoming ? 'Upcoming' : isLive ? 'Live' : 'Completed'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-4 text-center text-md-start">
                    <h3 className="fw-bold">{team2.name}</h3>
                    {team2.score && (
                      <p className="h5 text-muted mb-0">{team2.score}</p>
                    )}
                  </div>
                </div>

                {/* Match Info */}
                <div className="row mt-4 text-center">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-center text-muted mb-2">
                      <FaCalendar className="me-2" />
                      <span>{formatDetailedDate(date)}</span>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center justify-content-center text-muted mb-2">
                      <FaMapMarkerAlt className="me-2" />
                      <span>{venue}</span>
                    </div>
                  </div>
                </div>

                {/* Result */}
                {isCompleted && result.winner && (
                  <div className="text-center mt-3">
                    <div className="d-inline-flex align-items-center bg-success text-white px-3 py-2 rounded">
                      <FaTrophy className="me-2" />
                      <strong>{result.winner} won by {result.margin}</strong>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Main Content */}
          <div className="col-lg-8">
            {/* Match Story */}
            <section className="card mb-4">
              <div className="card-header bg-transparent">
                <h4 className="mb-0">Match Summary</h4>
              </div>
              <div className="card-body">
                {story && story.paragraphs ? (
                  story.paragraphs.map((paragraph, index) => (
                    <p key={index} className="mb-3">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-muted">Match summary not available.</p>
                )}
              </div>
            </section>

            {/* Turning Point */}
            {turningPoint && (
              <section className="card mb-4">
                <div className="card-header bg-transparent">
                  <h4 className="mb-0">Turning Point</h4>
                </div>
                <div className="card-body">
                  <p className="mb-0">{turningPoint}</p>
                </div>
              </section>
            )}

            {/* Key Moments */}
            {highlights && highlights.length > 0 && (
              <section className="card mb-4">
                <div className="card-header bg-transparent">
                  <h4 className="mb-0">Key Moments</h4>
                </div>
                <div className="card-body">
                  <ul className="list-unstyled mb-0">
                    {highlights.map((highlight, index) => (
                      <li key={index} className="mb-2 d-flex">
                        <span className="badge bg-primary me-3 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Video Highlights */}
            {videoUrl && (
              <section className="card mb-4">
                <div className="card-header bg-transparent d-flex align-items-center">
                  <FaVideo className="me-2 text-danger" />
                  <h4 className="mb-0">Video Highlights</h4>
                </div>
                <div className="card-body p-0">
                  <VideoPlayer
                    url={videoUrl}
                    title={`${team1.name} vs ${team2.name} Highlights`}
                    className="rounded-bottom"
                  />
                  <div className="p-3 small text-muted">
                    {/* TODO: Replace with official ICC video URL and credits */}
                    <strong>Note:</strong> This is a placeholder video. Replace with official ICC highlights.
                    Ensure proper licensing and credit the source.
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            {/* Player of the Match */}
            {playerOfMatch && (
              <section className="card mb-4">
                <div className="card-header bg-transparent d-flex align-items-center">
                  <FaStar className="me-2 text-warning" />
                  <h5 className="mb-0">Player of the Match</h5>
                </div>
                <div className="card-body text-center">
                  <div className="player-avatar placeholder-image rounded-circle mx-auto mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <FaStar className="text-warning h-100 w-100 p-3" />
                  </div>
                  <h6 className="fw-bold">{playerOfMatch}</h6>
                  <p className="text-muted small mb-0">
                    Outstanding performance that changed the game
                  </p>
                </div>
              </section>
            )}

            {/* Scorecard Summary */}
            {scorecard && (
              <section className="card mb-4">
                <div className="card-header bg-transparent">
                  <h5 className="mb-0">Scorecard Summary</h5>
                </div>
                <div className="card-body">
                  {scorecard.innings && scorecard.innings.map((inning, index) => (
                    <div key={index} className="mb-3">
                      <h6 className="fw-semibold">{inning.team}</h6>
                      <p className="small mb-1">
                        {inning.runs}/{inning.wickets} ({inning.overs} overs)
                      </p>
                      {inning.topBatsmen && inning.topBatsmen.length > 0 && (
                        <div className="small text-muted">
                          <strong>Top Scorers:</strong>{' '}
                          {inning.topBatsmen.join(', ')}
                        </div>
                      )}
                      {inning.topBowlers && inning.topBowlers.length > 0 && (
                        <div className="small text-muted">
                          <strong>Top Bowlers:</strong>{' '}
                          {inning.topBowlers.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Match Photos */}
            {photoUrls && photoUrls.length > 0 && (
              <section className="card">
                <div className="card-header bg-transparent d-flex align-items-center">
                  <FaImage className="me-2 text-info" />
                  <h5 className="mb-0">Match Photos</h5>
                </div>
                <div className="card-body">
                  <div className="row g-2">
                    {photoUrls.slice(0, 4).map((photoUrl, index) => (
                      <div key={index} className="col-6">
                        <div 
                          className="photo-thumbnail placeholder-image rounded"
                          style={{ height: '100px', cursor: 'pointer' }}
                          onClick={() => {
                            setSelectedImage(photoUrl)
                            setIsImageModalOpen(true)
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyPress={(e) => e.key === 'Enter' && (
                            setSelectedImage(photoUrl),
                            setIsImageModalOpen(true)
                          )}
                          aria-label={`View photo ${index + 1}`}
                        >
                          <div className="d-flex align-items-center justify-content-center h-100">
                            <FaImage className="text-muted" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {photoUrls.length > 4 && (
                    <div className="text-center mt-2">
                      <small className="text-muted">
                        +{photoUrls.length - 4} more photos
                      </small>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <Modal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        title="Match Photo"
        size="lg"
      >
        {selectedImage && (
          <div className="text-center">
            <img 
              src={selectedImage} 
              alt="Match action"
              className="img-fluid rounded"
              style={{ maxHeight: '70vh', objectFit: 'contain' }}
            />
            <div className="mt-3 small text-muted">
              {/* TODO: Replace with actual photo credit information */}
              {/* <strong>Credit:</strong> Official ICC Photographer */}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default MatchDetail
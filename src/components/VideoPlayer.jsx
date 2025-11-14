import { useState } from 'react'
import ReactPlayer from 'react-player'
import { FaPlay, FaSpinner } from 'react-icons/fa'
import './VideoPlayer.css'

function VideoPlayer({ url, title, thumbnail, className = '' }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handlePlay = () => {
    setIsPlaying(true)
    setIsLoading(true)
  }

  const handleReady = () => {
    setIsLoading(false)
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
  }

  return (
    <div className={`video-player ${className}`}>
      {!isPlaying ? (
        <div 
          className="video-thumbnail position-relative"
          role="button"
          tabIndex={0}
          onClick={handlePlay}
          onKeyPress={(e) => e.key === 'Enter' && handlePlay()}
          aria-label={`Play video: ${title}`}
        >
          {thumbnail ? (
            <img 
              src={thumbnail} 
              alt={`Thumbnail for ${title}`}
              className="thumbnail-image"
            />
          ) : (
            <div className="thumbnail-placeholder placeholder-image">
              Video 
            </div>
          )}
          <div className="play-overlay">
            <div className="play-button">
              <FaPlay />
            </div>
            <p className="video-title mb-0 mt-2 small">{title}</p>
          </div>
        </div>
      ) : (
        <div className="video-wrapper">
          {isLoading && (
            <div className="video-loading">
              <FaSpinner className="spinner" />
              <span>Loading video...</span>
            </div>
          )}
          
          {hasError ? (
            <div className="video-error text-center p-4">
              <p className="text-danger mb-2">
                Failed to load video
              </p>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={() => setHasError(false)}
              >
                Try Again
              </button>
            </div>
          ) : (
            <ReactPlayer
              url={url}
              width="100%"
              height="100%"
              playing={isPlaying}
              controls={true}
              onReady={handleReady}
              onError={handleError}
              config={{
                youtube: {
                  playerVars: {
                    modestbranding: 1,
                    rel: 0
                  }
                }
              }}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default VideoPlayer
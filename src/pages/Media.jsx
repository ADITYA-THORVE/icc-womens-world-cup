import { useState, useEffect } from 'react'
import { FaImage, FaVideo, FaSearch } from 'react-icons/fa'
import matchesData from '../data/matches.json'
import VideoPlayer from '../components/VideoPlayer'
import Modal from '../components/Modal'
import { setPageTitle } from '../utils/seo'

function Media() {
  const [activeTab, setActiveTab] = useState('images')
  const [selectedImage, setSelectedImage] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    setPageTitle('/media')
  }, [])

  // Extract all photos from matches
  const allPhotos = matchesData.matches.flatMap(match => 
    (match.photoUrls || []).map(url => ({
      url,
      match: `${match.team1.name} vs ${match.team2.name}`,
      date: match.date
    }))
  ).filter(photo => photo.url) // Remove empty URLs

  // Extract all videos from matches
  const allVideos = matchesData.matches
    .filter(match => match.videoUrl)
    .map(match => ({
      url: match.videoUrl,
      thumbnail: match.photoUrls?.[0], // Use first photo as thumbnail
      title: `${match.team1.name} vs ${match.team2.name} Highlights`,
      match: `${match.team1.name} vs ${match.team2.name}`,
      date: match.date
    }))

  const filteredPhotos = allPhotos.filter(photo =>
    photo.match.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredVideos = allVideos.filter(video =>
    video.match.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const openImageModal = (image) => {
    setSelectedImage(image)
    setIsModalOpen(true)
  }

  return (
    <div className="media-page py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col">
            <h1 className="page-title">Media Gallery</h1>
            <p className="text-muted">
              Photos and videos from the ICC Women's World Cup
            </p>
          </div>
        </div>

        {/* Tabs and Search */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div className="nav nav-pills">
                      <button
                        className={`nav-link ${activeTab === 'images' ? 'active' : ''}`}
                        onClick={() => setActiveTab('images')}
                      >
                        <FaImage className="me-2" />
                        Photos ({allPhotos.length})
                      </button>
                      <button
                        className={`nav-link ${activeTab === 'videos' ? 'active' : ''}`}
                        onClick={() => setActiveTab('videos')}
                      >
                        <FaVideo className="me-2" />
                        Videos ({allVideos.length})
                      </button>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="input-group">
                      <span className="input-group-text">
                        <FaSearch className="text-muted" />
                      </span>
                      <input
                        type="text"
                        className="form-control"
                        placeholder={`Search ${activeTab}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'images' && (
          <div className="images-section">
            {filteredPhotos.length > 0 ? (
              <div className="row g-3">
                {filteredPhotos.map((photo, index) => (
                  <div key={index} className="col-xl-3 col-lg-4 col-md-6">
                    <div 
                      className="card image-card h-100 shadow-sm"
                      role="button"
                      tabIndex={0}
                      onClick={() => openImageModal(photo)}
                      onKeyPress={(e) => e.key === 'Enter' && openImageModal(photo)}
                    >
                      <div className="image-wrapper" style={{ height: '200px', overflow: 'hidden' }}>
                         <img
                          src={photo.url || 'https://via.placeholder.com/400x300?text=No+Image+Available'}
                          alt={photo.match}
                           className="w-100 h-100 object-fit-cover rounded"
                            />
                          </div>

                      <div className="card-body">
                        <h6 className="card-title small mb-1">{photo.match}</h6>
                        <p className="text-muted small mb-0">
                          {new Date(photo.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <FaImage size={48} className="text-muted mb-3" />
                <h5 className="text-muted">No photos found</h5>
                <p className="text-muted">Try adjusting your search</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="videos-section">
            {filteredVideos.length > 0 ? (
              <div className="row g-4">
                {filteredVideos.map((video, index) => (
                  <div key={index} className="col-lg-6">
                    <div className="card h-100">
                      <VideoPlayer
                        url={video.url}
                        title={video.title}
                        thumbnail={video.thumbnail}
                      />
                      <div className="card-body">
                        <h6 className="card-title">{video.match}</h6>
                        <p className="text-muted small mb-0">
                          {new Date(video.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <FaVideo size={48} className="text-muted mb-3" />
                <h5 className="text-muted">No videos found</h5>
                <p className="text-muted">Try adjusting your search</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Image Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedImage?.match}
        size="lg"
      >
        {selectedImage && (
          <div className="text-center">
            <div 
              className="modal-image-placeholder placeholder-image rounded mb-3"
              style={{ height: '400px' }}
            >
              <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
                <FaImage size={48} className="mb-2" />
                <p>Match Photo</p>
                <small>{selectedImage.match}</small>
              </div>
            </div>
            <div className="small text-muted">
              {/* TODO: Replace with actual photo credit information */}
              {/* <strong>Credit:</strong> Official ICC Photographer */}
              <br />
              {/* <strong>Note:</strong> Replace placeholder with actual ICC photo URL */}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Media
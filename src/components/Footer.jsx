import { Link } from 'react-router-dom'
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaYoutube, 
  FaTrophy,
  FaExternalLinkAlt 
} from 'react-icons/fa'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="footer-brand d-flex align-items-center mb-3">
              <FaTrophy className="me-2 text-warning" />
              <h5 className="mb-0 fw-bold"> ✨Winners✨ </h5><FaTrophy className="ms-2 text-warning" />
            </div>
            <strong className="text-light-emphasis">
             <b><strong> Heartfelt congratulations to all the teams who participated in the ICC Women’s </strong>
              World Cup for their remarkable performances and inspiring spirit! This tournament has
               truly celebrated the strength, skill, and determination of women in cricket. 
               Every match showcased extraordinary talent, teamwork, and sportsmanship that
                has won the hearts of millions across the world. A special salute to the winning team for their
                 outstanding achievement and dedication, which has set new standards in the history of women’s
                  cricket. The ICC Women’s World Cup 2025 will always be remembered as a symbol of passion, perseverance,
                   and global unity through the beautiful game of cricket.</b> 🌍🏏✨
            </strong>
            <div className="social-links">
              <a 
                href="https://www.facebook.com/icc/videos/moments-to-cherish-from-a-maiden-womens-icc-cricket-world-cup-triumph-cwc25/2834796436728781/" 
                className="social-link"
                aria-label="Follow on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://x.com/cricketworldcup?lang=en" 
                className="social-link"
                aria-label="Follow on Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://www.instagram.com/reel/DQ01o5TEoQA/" 
                className="social-link"
                aria-label="Follow on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://www.youtube.com/watch?v=fQzZtqcVoTg&pp=ygUqaWNjIHdvbWVucyB3b3JsZCBjdXAgZmluYWwgMjAyNSBoaWdobGlnaHRz" 
                className="social-link"
                aria-label="Follow on YouTube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
          
          
          
          <div className="col-lg-4">
            <h3 className="text-uppercase fw-bold mb-3">🥂🏆Winners🏆🥂</h3>
            <div className="text-light-emphasis">
              <p className="mb-2">
                 <h3>❤️✨ Indian Womens ❤️✨</h3> <br />
                <h4> Name:-Aditya Jayaram Thorve</h4>
                
              </p>
              <p className="mb-2">
               <h4>Email:- thorveaditya111@gmail.com</h4> 
              </p>
              <p className="mb-0">
                <h4>Phone:- 9322 90 131</h4>
              </p>
              <p className='mb-3'>
                <h3>🙏🌟Thanks for your Valuable Responce🙏🌟 </h3><b />
              </p>
            </div>
          </div>
        </div>
        
        <hr className="my-4 border-secondary" />
        
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-light-emphasis">
              
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="footer-links">
              <a href="/privacy" className="footer-link small me-3"></a>
              <a href="/terms" className="footer-link small me-3"></a>
              <a href="/accessibility" className="footer-link small"></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
import { useEffect } from 'react'
import { FaTrophy, FaHistory, FaUsers, FaAward, FaAlipay, FaAngleLeft, FaAmazon, FaAmbulance } from 'react-icons/fa'
import { setPageTitle } from '../utils/seo'

function About() {
  useEffect(() => {
    setPageTitle('/about')
  }, [])

  const features = [
    {
      icon: FaTrophy,
      title: 'Winner of Tournament',
      description: "The Indian Women’s Cricket Team represents courage, passion, and excellence on the global stageWith every match, they inspire millions through their skill, teamwork, and determination."
                  
    },
    {
      icon: FaHistory,
      title: 'History of Winner',
      description: 'The Indian Women’s team became champions for the first time by defeating South Africa Women’s cricket team in the final.The final was held at DY Patil Stadium, Navi Mumbai on 2 November 2025.'
    },
      {
      icon: FaUsers,
      title: 'Global Participation',
      description: ' The Indian Women’s Cricket Team represents India on the global stage, showcasing skill and spirit. Their participation in world tournaments highlights India’s growing strength in international women’s cricket. expalin me in marathi '
    },
    {
      icon: FaAward,
      title: 'Excellence in Sports',
      description: 'Team India continues to achieve excellence in sports through dedication, teamwork, and passion. Their outstanding performances inspire millions and reflect the true spirit of Indian sportsmanship across the world.'
    }
  ]

  const milestones = [
    { year: '2025', event: 'India defeated South Africa womens national cricket team by 52 runs in the final .' },
    { year: '2025', event: 'The match atmosphere (huge crowd, home ground final) provided an extra boost.' },
    { year: '2025', event: 'Jemimah Rodrigues – Scored an unbeaten 127 in the semi-final, leading India’s record chase.' },
    { year: '2025', event: 'Smriti Mandhana – Gave solid starts with aggressive opening partnerships.' },
    { year: '2025', event: 'Harleen Deol – Played steady innings under pressure and fielded brilliantly.' },
  { year : '2025', event: 'Harmanpreet Kaur – Played a calm captain’s knock of 89 and inspired the team’s comeback.' },
  ]

  return (
    <div className="about-page py-5">
      <div className="container">
        {/* Header */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="page-title mb-4">🏆About the Winner of the 2025 ICC Women’s World Cup🏆 </h1>
            <p className="lead text-muted">
              <h3>❤️The Indian Women’s Cricket Team stands as a symbol of pride and strength in international women’s cricket.
              With exceptional skill, determination, and true sportsmanship, the team continues to inspire millions of fans around the world.
              Their participation in tournaments like the ICC Women’s World Cup celebrates the growing popularity of 
              women’s cricket and reflects the shining spirit of India’s sporting culture.❤️</h3>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="row mb-5">
          {features.map((feature, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div className="card h-100 border-0 text-center">
                <div className="card-body">
                  <feature.icon size={48} className="text-accent mb-3" />
                  <h5 className="card-title">{feature.title}</h5>
                  <p className="card-text text-muted">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* History Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto">
            <div className="card">
              <div className="card-header bg-transparent">
                <h3 className="mb-0">Team History</h3>
              </div>
              <div className="card-body">
                <p className="mb-4">
                  The Women's Cricket World Cup has been held since 1973, making it 
                  one of the oldest international cricket tournaments. Over the years, 
                  it has grown in stature and popularity, showcasing the incredible 
                  talent and dedication of women cricketers worldwide.
                </p>
                
                <div className="milestones">
                  <h5 className="mb-3">Key Milestones</h5>
                  <div className="row">
                    {milestones.map((milestone, index) => (
                      <div key={index} className="col-md-6 mb-3">
                        <div className="d-flex">
                          <span className="badge bg-accent me-3 flex-shrink-0">
                            {milestone.year}
                          </span>
                          <span>{milestone.event}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="row">
              <div className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-header bg-transparent">
                    <h4 className="mb-0">Our Mission*</h4>
                  </div>
                  <div className="card-body">
                    <p>
                      To promote and strengthen Indian women’s cricket by creating opportunities for talented 
                      players to showcase their skills, achieve excellence,
                       and inspire young girls across the nation to take up the sport and represent
                        India at the global level with pride and determination.
                    </p>
                    <ul className="mb-0">
                      <li>Promote gender equality in cricket</li>
                      <li>Develop women's cricket infrastructure</li>
                      <li>Increase global participation and viewership</li>
                      <li>Maintain the highest standards of sportsmanship</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-header bg-transparent">
                    <h4 className="mb-0">Value of Team*</h4>
                  </div>
                  <div className="card-body">
                    <ul className="mb-0">
                      <li><strong>Excellence:</strong> Striving for the highest standards in performance</li>
                      <li><strong>Integrity:</strong> Maintaining fairness and transparency</li>
                      <li><strong>Inclusion:</strong> Welcoming diverse participation</li>
                      <li><strong>Innovation:</strong> Embracing new technologies and formats</li>
                      <li><strong>Inspiration:</strong> Motivating future generations</li>
                      <li><strong>Respect:</strong> Honoring the spirit of cricket</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        Contact/Info
        <div className="row mt-5">
          <div className="col-12">
            <div className="card bg-light">
              <div className="card-body text-center">
                <h5 className="mb-3"> 🏆ICC Women's World Cup Winner Of 2025🏆</h5>
                <p className="text-muted mb-3">
                  {/* For official updates, schedules, and news, visit the ICC website */}
                </p>

                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <a 
                    href="https://www.hotstar.com/in/sports/cricket/tournaments/icc-womens-cricket-world-cup" 
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    Visit ICC Official Website
                  {/* </a> */}
                  {/* <a 
                    // href="https://www.icc-cricket.com/womens-world-cup" 
                    className="btn btn-outline-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  > */}
                    {/* Women's World Cup Section */}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
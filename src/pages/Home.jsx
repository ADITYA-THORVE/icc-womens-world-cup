import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaTrophy, FaUsers, FaCalendar, FaImage } from 'react-icons/fa'
import matchesData from '../data/matches.json'
import teamsData from '../data/teams.json'
import MatchCard from '../components/MatchCard'
import { setPageTitle } from '../utils/seo'

function Home() {
  const [featuredMatches, setFeaturedMatches] = useState([])
  const [upcomingMatches, setUpcomingMatches] = useState([])
  const [recentMatches, setRecentMatches] = useState([])

  useEffect(() => {
    setPageTitle('/')
    
     
    const allMatches = matchesData.matches
    const upcoming = allMatches
      .filter(match => match.status === 'upcoming')
      .slice(0, 3)
    const recent = allMatches
      .filter(match => match.status === 'completed')
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3)

    setFeaturedMatches([...upcoming, ...recent].slice(0, 4))
    setUpcomingMatches(upcoming)
    setRecentMatches(recent.slice(0, 3))
  }, [])

  const stats = [
    { icon: FaTrophy, label: 'Tournaments', value: '13' },
    { icon: FaUsers, label: 'Teams', value: teamsData.teams.length.toString() },
    { icon: FaCalendar, label: 'Matches', value: matchesData.matches.length.toString() },
    { icon: FaImage, label: 'Media Items', value: '20+' }
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-accent text-white py-5">
        <div className="container">
          <div className="row align-items-center min-vh-50 py-5">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                ICC Women's World Cup 2025
              </h1>
              <p className="lead mb-4">
                <b>INDIA created history by winning the ICC Women’s Cricket World Cup 2025, defeating South Africa in the final at DY Patil Stadium, Navi Mumbai.
                 With stellar performances from Shafali Verma and Deepti Sharma, India claimed their maiden title,
                  marking a milestone for women’s cricket and global gender equality in the sport.</b>
              </p>
              <div className="hero-buttons">
                <Link to="/matches" className="btn btn-light btn-lg me-3 mb-2">
                  View Matches <FaArrowRight className="ms-2" />
                </Link>
                <Link to="/teams" className="btn btn-outline-light btn-lg mb-2">
                  Explore Teams
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-image placeholder-image rounded" style={{ height: '400px' }}>
                {/* TODO: Replace with official ICC hero image */}
                <div className="d-flex align-items-center justify-content-center h-100 text-dark">
                  <div>
                    <img src='https://img.onmanorama.com/content/dam/mm/en/archive/sports/cricket/images/2025/11/2/india-world-cup-trophy.jpg?w=1120&h=583'
                    height={390}width={630}></img>                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5 bg-light">
        <div className="container">
          <div className="row text-center">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-md-3 mb-4">
                <stat.icon size={48} className="text-accent mb-3" />
                <h3 className="fw-bold text-accent">{stat.value}</h3>
                <p className="text-muted mb-0">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Matches */}
      <section className="featured-matches py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col">
              <h2 className="section-title">Featured Matches</h2>
              <p className="text-muted">An extraordinary display of talent, teamwork, and tenacity</p>
            </div>
            <div className="col-auto">
              <Link to="/matches" className="btn btn-outline-primary">
                View All Matches
              </Link>
            </div>
          </div>
          
          <div className="row g-4">
            {featuredMatches.map(match => (
              <div key={match.id} className="col-xl-3 col-lg-4 col-md-6">
                <MatchCard match={match} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming & Recent Matches */}
      <section className="matches-split py-5 bg-light">
        <div className="container">
          <div className="row">
            {/* Upcoming Matches */}
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Upcoming Matches</h3>
                <Link to="/matches?filter=upcoming" className="btn btn-sm btn-outline-primary">
                  View All
                </Link>
              </div>
              <div className="row g-3">
                {upcomingMatches.map(match => (
                  <div key={match.id} className="col-12">
                    <MatchCard match={match} />
                  </div>
                ))}
                {upcomingMatches.length === 0 && (
                  <div className="col-12 text-center py-4">
                    <p className="text-muted">No upcoming matches scheduled</p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Matches */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">Recent Results</h3>
                <Link to="/matches?filter=completed" className="btn btn-sm btn-outline-primary">
                  View All
                </Link>
              </div>
              <div className="row g-3">
                {recentMatches.map(match => (
                  <div key={match.id} className="col-12">
                    <MatchCard match={match} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 bg-accent text-white">
        <div className="container text-center">
          <h2 className="mb-3">Never Miss a Moment</h2>
          <p className="lead mb-4">
            May every shot we play and wicket we take bring us closer to victory. Let every effort from our team  lead us to glory!
          </p>
          <div className="cta-buttons">
            <Link to="/media" className="btn btn-light btn-lg me-3 mb-2">
              Explore Media
            </Link>
            <Link to="/about" className="btn btn-outline-light btn-lg mb-2">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
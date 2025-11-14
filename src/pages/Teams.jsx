import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaTrophy, FaUsers, FaSearch } from 'react-icons/fa'
import teamsData from '../data/teams.json'
import matchesData from '../data/matches.json'
import { setPageTitle } from '../utils/seo'

function Teams() {
  const [teams, setTeams] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    setPageTitle('/teams')
    
    // Calculate team stats from matches
    const teamsWithStats = teamsData.teams.map(team => {
      const teamMatches = matchesData.matches.filter(match => 
        match.team1.name === team.name || match.team2.name === team.name
      )
      
      const completedMatches = teamMatches.filter(match => match.status === 'completed')
      const wins = completedMatches.filter(match => 
        match.result.winner === team.name
      ).length
      
      return {
        ...team,
        matchesPlayed: completedMatches.length,
        wins,
        losses: completedMatches.length - wins,
        winPercentage: completedMatches.length > 0 ? 
          ((wins / completedMatches.length) * 100).toFixed(1) : 0
      }
    })
    
    setTeams(teamsWithStats)
  }, [])

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.captain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.coach.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="teams-page py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col">
            <h1 className="page-title">Teams</h1>
            <p className="text-muted">
              Meet the teams competing in the ICC Women's World Cup
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search teams by name, captain, or coach..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Teams Grid */}
        <div className="row g-4">
          {filteredTeams.map(team => (
            <div key={team.id} className="col-xl-4 col-lg-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="row align-items-center mb-3">
                    <div className="col-auto">
                      <div 
                       className="team-logo rounded-circle overflow-hidden"
                        style={{ width: '100px', height: '100px' }}
                        >
                            <img 
                            src={team.logo} 
                            alt={`${team.name} logo`} 
                            className="img-fluid w-100 h-100 object-fit-cover"
                             />
                            </div>

                    </div>
                    <div className="col">
                      <h5 className="card-title mb-1">{team.name}</h5>
                      <p className="text-muted small mb-0">{team.region}</p>
                    </div>
                  </div>

                  Team Info
                  <div className="team-info mb-3">
                    <div className="row text-center">
                      <div className="col-4">
                        <div className="border-end">
                          <h6 className="fw-bold text-accent mb-1">{team.matchesPlayed}</h6>
                          <small className="text-muted">Matches</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="border-end">
                          <h6 className="fw-bold text-success mb-1">{team.wins}</h6>
                          <small className="text-muted">Wins</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <h6 className="fw-bold text-accent mb-1">{team.winPercentage}5%</h6>
                        <small className="text-muted">Win Rate</small>
                      </div>
                    </div>
                  </div>

                  {/* Key People */}
                  <div className="key-people">
                    <div className="row small">
                      <div className="col-6">
                        <strong>Captain:</strong>
                        <div className="text-muted">{team.captain}</div>
                      </div>
                      <div className="col-6">
                        <strong>Coach:</strong>
                        <div className="text-muted">{team.coach}</div>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  {team.worldCupTitles > 0 && (
                    <div className="achievements mt-3">
                      <div className="d-flex align-items-center text-warning small">
                        <FaTrophy className="me-1" />
                        <span>{team.worldCupTitles} World Cup Title(s)</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* <div className="card-footer bg-transparent">
                  <Link 
                    to={`/matches?team=${encodeURIComponent(team.name)}`}
                    className="btn btn-outline-primary btn-sm w-100"
                  >
                    View Team Matches
                  </Link>
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {filteredTeams.length === 0 && (
          <div className="text-center py-5">
            {/* <h5 className="text-muted">No teams found</h5> */}
            {/* <p className="text-muted">Try adjusting your search</p> */}
          </div>
        )}
      </div>
    </div>
  )
}

export default Teams
import { useState, useEffect } from 'react'
import { FaSearch, FaTrophy, FaUser, FaSort } from 'react-icons/fa'
import playersData from '../data/players.json'
import { setPageTitle } from '../utils/seo'

function Players() {
  const [players, setPlayers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [filterTeam, setFilterTeam] = useState('all')

  useEffect(() => {
    setPageTitle('/players')
    setPlayers(playersData.players)
  }, [])

  const filteredPlayers = players
    .filter(player =>
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.team.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.role.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(player => filterTeam === 'all' || player.team === filterTeam)
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'team':
          return a.team.localeCompare(b.team)
        case 'role':
          return a.role.localeCompare(b.role)
        case 'matches':
          return b.matches - a.matches
        case 'runs':
          return (b.battingStats?.runs || 0) - (a.battingStats?.runs || 0)
        case 'wickets':
          return (b.bowlingStats?.wickets || 0) - (a.bowlingStats?.wickets || 0)
        default:
          return a.name.localeCompare(b.name)
      }
    })

  const teams = [...new Set(players.map(player => player.team))].sort()

  return (
    <div className="players-page py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col">
            <h1 className="page-title">Players</h1>
            <p className="text-muted">
              Get to know the stars of the ICC Women's World Cup
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className="input-group">
              <span className="input-group-text">
                <FaSearch className="text-muted" />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search players..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <select
              className="form-select"
              value={filterTeam}
              onChange={(e) => setFilterTeam(e.target.value)}
            >
              <option value="all">All Teams</option>
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
          
          <div className="col-md-4 mb-3">
            <select
              className="form-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="team">Sort by Team</option>
              <option value="role">Sort by Role</option>
              <option value="matches">Sort by Matches</option>
              <option value="runs">Sort by Runs</option>
              <option value="wickets">Sort by Wickets</option>
            </select>
          </div>
        </div>

        {/* Players Grid */}
        <div className="row g-4">
          {filteredPlayers.map(player => (
            <div key={player.id} className="col-xl-3 col-lg-4 col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  {/* Player Photo */}
                  <div className="player-photo rounded-circle mx-auto mb-3 overflow-hidden" 
                     style={{ width: '100px', height: '100px' }}>
                     {player.image ? (
                      <img
                        src={player.image}
                        alt={player.name}
                        className="img-fluid w-100 h-100 object-fit-cover"
                         />
                         ) : (
                         <FaUser className="text-muted h-100 w-100 p-3" />
                           )}
                           </div>
                  {/* Player Info */}
                  <h6 className="card-title mb-1">{player.name}</h6>
                  <p className="text-muted small mb-2">{player.team}</p>
                  
                  <div className="badge bg-primary mb-3">{player.role}</div>

                  {/* Stats */}
                  <div className="player-stats small">
                    <div className="row text-center">
                      <div className="col-6 border-end">
                        <div className="fw-bold text-accent">
                          {player.matches}
                        </div>
                        <small className="text-muted">Matches</small>
                      </div>
                      <div className="col-6">
                        <div className="fw-bold text-accent">
                          {player.battingStats?.runs || 0}
                        </div>
                        <small className="text-muted">Runs</small>
                      </div>
                    </div>
                    
                    {(player.battingStats?.average || player.bowlingStats?.wickets) && (
                      <div className="row text-center mt-2">
                        {player.battingStats?.average && (
                          <div className="col-6 border-end">
                            <div className="fw-bold text-accent">
                              {player.battingStats.average}
                            </div>
                            <small className="text-muted">Avg</small>
                          </div>
                        )}
                        {player.bowlingStats?.wickets && (
                          <div className="col-6">
                            <div className="fw-bold text-accent">
                              {player.bowlingStats.wickets}
                            </div>
                            <small className="text-muted">Wickets</small>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Achievements */}
                  {player.achievements && player.achievements.length > 0 && (
                    <div className="achievements mt-3">
                      <div className="d-flex align-items-center justify-content-center text-warning small">
                        <FaTrophy className="me-1" />
                        <span>{player.achievements.length} award(s)</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlayers.length === 0 && (
          <div className="text-center py-5">
            <h5 className="text-muted">No players found</h5>
            <p className="text-muted">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Players
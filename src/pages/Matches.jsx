import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FaFilter, FaSort } from 'react-icons/fa'
import matchesData from '../data/matches.json'
import MatchCard from '../components/MatchCard'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'
import { setPageTitle } from '../utils/seo'
import { formatMatchDate } from '../utils/date'

function Matches() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [teamFilter, setTeamFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(1)
  const matchesPerPage = 9

  useEffect(() => {
    setPageTitle('/matches')
    
    // Initialize from URL params
    const query = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'all'
    const team = searchParams.get('team') || 'all'
    const sort = searchParams.get('sort') || 'date'
    const page = parseInt(searchParams.get('page') || '1')

    setSearchQuery(query)
    setStatusFilter(status)
    setTeamFilter(team)
    setSortBy(sort)
    setCurrentPage(page)
  }, [searchParams])

  // Get unique teams for filter
  const allTeams = useMemo(() => {
    const teams = new Set()
    matchesData.matches.forEach(match => {
      teams.add(match.team1.name)
      teams.add(match.team2.name)
    })
    return Array.from(teams).sort()
  }, [])

  // Filter and sort matches
  const filteredMatches = useMemo(() => {
    let filtered = matchesData.matches.filter(match => {
      // Search filter
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch = 
        match.team1.name.toLowerCase().includes(searchLower) ||
        match.team2.name.toLowerCase().includes(searchLower) ||
        match.venue.toLowerCase().includes(searchLower) ||
        (match.result.winner && match.result.winner.toLowerCase().includes(searchLower))

      // Status filter
      const matchesStatus = statusFilter === 'all' || match.status === statusFilter

      // Team filter
      const matchesTeam = teamFilter === 'all' || 
        match.team1.name === teamFilter || 
        match.team2.name === teamFilter

      return matchesSearch && matchesStatus && matchesTeam
    })

    // Sort matches
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date)
        case 'date-asc':
          return new Date(a.date) - new Date(b.date)
        case 'team':
          return a.team1.name.localeCompare(b.team1.name)
        default:
          return new Date(b.date) - new Date(a.date)
      }
    })

    return filtered
  }, [searchQuery, statusFilter, teamFilter, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredMatches.length / matchesPerPage)
  const paginatedMatches = useMemo(() => {
    const startIndex = (currentPage - 1) * matchesPerPage
    return filteredMatches.slice(startIndex, startIndex + matchesPerPage)
  }, [filteredMatches, currentPage, matchesPerPage])

  const handleSearch = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
    updateURLParams({ search: query, page: 1 })
  }

  const handleStatusFilter = (status) => {
    setStatusFilter(status)
    setCurrentPage(1)
    updateURLParams({ status, page: 1 })
  }

  const handleTeamFilter = (team) => {
    setTeamFilter(team)
    setCurrentPage(1)
    updateURLParams({ team, page: 1 })
  }

  const handleSort = (sort) => {
    setSortBy(sort)
    updateURLParams({ sort })
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    updateURLParams({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const updateURLParams = (updates) => {
    const newParams = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value.toString())
      } else {
        newParams.delete(key)
      }
    })
    setSearchParams(newParams)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('all')
    setTeamFilter('all')
    setSortBy('date')
    setCurrentPage(1)
    setSearchParams({})
  }

  return (
    <div className="matches-page py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col">
            <h1 className="page-title">Match Schedule & Results</h1>
            <p className="text-muted">
              Follow all the action from the ICC Women's World Cup
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="row mb-4">
          <div className="col-md-8 mb-3 mb-md-0">
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search matches by team, venue, or result..."
            />
          </div>
          <div className="col-md-4 d-flex gap-2">
            <select
              className="form-select"
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              aria-label="Sort matches"
            >
              <option value="date">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="team">Sort by Team</option>
            </select>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <div className="row g-3 align-items-end">
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">
                      <FaFilter className="me-2" />
                         Status
                    </label>
                    <select
                      className="form-select"
                      value={statusFilter}
                      onChange={(e) => handleStatusFilter(e.target.value)}
                    >
                      <option value="all">All Matches</option>
                      <option value="upcoming">Upcoming</option>
                      <option value="live">Live</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Team</label>
                    <select
                      className="form-select"
                      value={teamFilter}
                      onChange={(e) => handleTeamFilter(e.target.value)}
                    >
                      <option value="all">All Teams</option>
                      {allTeams.map(team => (
                        <option key={team} value={team}>{team}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="col-md-4">
                    <button
                      className="btn btn-outline-secondary w-100"
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="row mb-3">
          <div className="col">
            <p className="text-muted mb-0">
              Showing {paginatedMatches.length} of {filteredMatches.length} matches
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
        </div>

        {/* Matches Grid */}
        {paginatedMatches.length > 0 ? (
          <>
            <div className="row g-4">
              {paginatedMatches.map(match => (
                <div key={match.id} className="col-xl-4 col-lg-6">
                  <MatchCard match={match} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="row mt-5">
                <div className="col-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="row">
            <div className="col-12">
              <div className="card text-center py-5">
                <div className="card-body">
                  <h5 className="text-muted">No matches found</h5>
                  <p className="text-muted mb-3">
                    Try adjusting your search or filters
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={clearFilters}
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Matches
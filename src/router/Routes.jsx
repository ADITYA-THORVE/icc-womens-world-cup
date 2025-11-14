import { Routes as RouterRoutes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Matches from '../pages/Matches'
import MatchDetail from '../pages/MatchDetail'
import Teams from '../pages/Teams'
import Players from '../pages/Players'
import Media from '../pages/Media'
import About from '../pages/About'
import NotFound from '../pages/NotFound'

function Routes() {
  return (
    <RouterRoutes>
      <Route path="/" element={<Home />} />
      <Route path="/matches" element={<Matches />} />
      <Route path="/matches/:id" element={<MatchDetail />} />
      <Route path="/teams" element={<Teams />} />
      <Route path="/players" element={<Players />} />
      <Route path="/media" element={<Media />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </RouterRoutes>
  )
}

export default Routes
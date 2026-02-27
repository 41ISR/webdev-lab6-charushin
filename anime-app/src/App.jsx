import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AnimeDetails from './pages/AnimeDetails'
import Favorites from './pages/Favorites'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="anime/:id" element={<AnimeDetails />} />
        <Route path="favorites" element={<Favorites />} />
      </Route>
    </Routes>
  )
}

export default App

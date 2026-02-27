import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAnimeDetails } from '../api/anilist'

function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadFavorites()
  }, [])

  async function loadFavorites() {
    try {
      setLoading(true)
      const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]')
      
      if (favoriteIds.length === 0) {
        setFavorites([])
        setLoading(false)
        return
      }

      const animePromises = favoriteIds.map(id => getAnimeDetails(id))
      const animeData = await Promise.all(animePromises)
      setFavorites(animeData)
    } catch (error) {
      console.error('Error loading favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleAnimeClick(id) {
    navigate(`/anime/${id}`)
  }

  if (loading) {
    return <div className="loading">Загрузка...</div>
  }

  if (favorites.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Избранное пусто</h2>
          <p>Добавьте аниме в избранное, чтобы они появились здесь</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', fontSize: '24px' }}>Избранное</h2>
      <div className="anime-grid">
        {favorites.map(anime => (
          <div
            key={anime.id}
            className="anime-card"
            onClick={() => handleAnimeClick(anime.id)}
          >
            <img src={anime.coverImage.large} alt={anime.title.romaji} />
            <div className="anime-card-content">
              <h3>{anime.title.english || anime.title.romaji}</h3>
              <div className="anime-card-info">
                <span>⭐ {anime.averageScore ? anime.averageScore / 10 : 'N/A'}</span>
                <span>{anime.episodes ? `${anime.episodes} эп.` : 'N/A'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites

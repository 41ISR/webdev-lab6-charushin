import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getAnimeDetails } from '../api/anilist'

function AnimeDetails() {
  const { id } = useParams()
  const [anime, setAnime] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    loadAnimeDetails()
    checkFavorite()
  }, [id])

  async function loadAnimeDetails() {
    try {
      setLoading(true)
      const data = await getAnimeDetails(id)
      setAnime(data)
    } catch (error) {
      console.error('Error loading anime details:', error)
    } finally {
      setLoading(false)
    }
  }

  function checkFavorite() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    setIsFavorite(favorites.includes(id))
  }

  function toggleFavorite() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]')
    
    if (isFavorite) {
      const updated = favorites.filter(fav => fav !== id)
      localStorage.setItem('favorites', JSON.stringify(updated))
      setIsFavorite(false)
    } else {
      favorites.push(id)
      localStorage.setItem('favorites', JSON.stringify(favorites))
      setIsFavorite(true)
    }
  }

  if (loading) {
    return <div className="loading">Загрузка...</div>
  }

  if (!anime) {
    return <div className="error">Аниме не найдено</div>
  }

  const cleanDescription = anime.description?.replace(/<[^>]*>/g, '') || 'Описание отсутствует'

  return (
    <div className="container">
      <div className="anime-details">
        <div className="anime-header">
          <div className="anime-poster">
            <img src={anime.coverImage.large} alt={anime.title.romaji} />
          </div>
          <div className="anime-info">
            <h1>{anime.title.english || anime.title.romaji}</h1>
            
            <div className="anime-meta">
              <div className="anime-meta-item">
                <span className="anime-meta-label">Рейтинг:</span>
                <span className="anime-meta-value">
                  ⭐ {anime.averageScore ? anime.averageScore / 10 : 'N/A'}
                </span>
              </div>
              <div className="anime-meta-item">
                <span className="anime-meta-label">Эпизоды:</span>
                <span className="anime-meta-value">{anime.episodes || 'N/A'}</span>
              </div>
              <div className="anime-meta-item">
                <span className="anime-meta-label">Длительность:</span>
                <span className="anime-meta-value">{anime.duration ? `${anime.duration} мин` : 'N/A'}</span>
              </div>
              <div className="anime-meta-item">
                <span className="anime-meta-label">Статус:</span>
                <span className="anime-meta-value">{anime.status || 'N/A'}</span>
              </div>
              {anime.seasonYear && (
                <div className="anime-meta-item">
                  <span className="anime-meta-label">Год:</span>
                  <span className="anime-meta-value">{anime.seasonYear}</span>
                </div>
              )}
            </div>

            {anime.genres && anime.genres.length > 0 && (
              <div className="genres">
                {anime.genres.map(genre => (
                  <span key={genre} className="genre-tag">{genre}</span>
                ))}
              </div>
            )}

            {anime.studios?.nodes && anime.studios.nodes.length > 0 && (
              <div className="anime-meta-item">
                <span className="anime-meta-label">Студия:</span>
                <span className="anime-meta-value">
                  {anime.studios.nodes.map(s => s.name).join(', ')}
                </span>
              </div>
            )}

            <button
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={toggleFavorite}
            >
              {isFavorite ? '❤️ Удалить из избранного' : '🤍 Добавить в избранное'}
            </button>
          </div>
        </div>

        <div className="description">
          <h2>Описание</h2>
          <p>{cleanDescription}</p>
        </div>
      </div>
    </div>
  )
}

export default AnimeDetails

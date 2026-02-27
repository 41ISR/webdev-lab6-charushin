import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchAnime, getTrendingAnime } from '../api/anilist'

function Home() {
  const [animeList, setAnimeList] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadTrending()
  }, [])

  async function loadTrending() {
    try {
      setLoading(true)
      const data = await getTrendingAnime()
      setAnimeList(data)
    } catch (error) {
      console.error('Error loading trending anime:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(e) {
    const query = e.target.value
    setSearchQuery(query)

    if (query.trim()) {
      try {
        setLoading(true)
        const data = await searchAnime(query)
        setAnimeList(data)
      } catch (error) {
        console.error('Error searching anime:', error)
      } finally {
        setLoading(false)
      }
    } else {
      loadTrending()
    }
  }

  function handleAnimeClick(id) {
    navigate(`/anime/${id}`)
  }

  return (
    <div className="container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Поиск аниме..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : (
        <div className="anime-grid">
          {animeList.map(anime => (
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
      )}
    </div>
  )
}

export default Home

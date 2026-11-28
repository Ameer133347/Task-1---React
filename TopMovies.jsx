
 import { Crown } from 'lucide-react'
import MovieCard from './MovieCard.jsx'

export default function TopMovies({ movies }) {
  // Create a copy before sorting to preserve the original array
  const topThree = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3)

  return (
    <section className="top-section" id="top-movies">
      <div className="section-heading">
        <div>
          <span className="section-kicker">
            <Crown size={13} />
            THE CROWD FAVORITES
          </span>

          <h2>
            Top <span className="accent-text">3.</span>
          </h2>
        </div>

        <span className="movie-count">
          HIGHEST RATED
        </span>
      </div>

      <div className="movie-grid top-grid">
        {topThree.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </section>
  )
}

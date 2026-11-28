
 import { ArrowRight } from 'lucide-react'
import MovieCard from './MovieCard.jsx'

export default function MovieSection({ genre, movies }) {
  return (
    <section className="movie-section">
      <div className="section-heading">
        <div>
          <span className="section-kicker">
            EXPLORE BY CATEGORY
          </span>

          <h2>
            {genre}
            <span className="genre-dot">.</span>
          </h2>
        </div>

        <span className="movie-count">
          {movies.length} {movies.length === 1 ? 'MOVIE' : 'MOVIES'}
        </span>
      </div>

      {movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No movies in this genre yet. Check back soon!
        </div>
      )}

      <a className="section-link" href="#top-movies">
        Discover more
        <ArrowRight size={15} />
      </a>
    </section>
  )
}

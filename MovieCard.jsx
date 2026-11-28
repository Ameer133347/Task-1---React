
import { Star, Ticket } from 'lucide-react'

function getSeatStatus(seats) {
  if (seats === 0) {
    return {
      text: 'Sold out',
      className: 'sold-out',
    }
  }

  if (seats <= 4) {
    return {
      text: `Only ${seats} seats left`,
      className: 'few-seats',
    }
  }

  return {
    text: 'Available',
    className: 'available',
  }
}

export default function MovieCard({ movie }) {
  const seatStatus = getSeatStatus(movie.seats)

  return (
    <article className="movie-card">
      <div
        className={`poster-wrap ${
          movie.seats === 0 ? 'poster-sold' : ''
        }`}
      >
        <img
          className="movie-poster"
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
        />

        {movie.rating >= 8.5 && (
          <span className="top-rated-badge">
            TOP RATED
          </span>
        )}

        <span className={`seat-badge ${seatStatus.className}`}>
          <Ticket size={13} />
          {seatStatus.text}
        </span>
      </div>

      <div className="movie-info">
        <div className="movie-title-row">
          <h3>{movie.title}</h3>

          <span className="rating">
            <Star size={14} fill="currentColor" />
            {movie.rating.toFixed(1)}
          </span>
        </div>

        <div className="movie-meta">
          <span>{movie.year}</span>
          <i />
          <span>{movie.genre}</span>
        </div>
      </div>
    </article>
  )
}

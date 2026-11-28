
import { ArrowDown, Play } from 'lucide-react'

export default function Hero({ movieCount }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="live-dot" />
          YOUR NEXT MOVIE NIGHT STARTS HERE
        </div>

        <h1>
          Stories worth
          <br />
          staying <span>up for.</span>
        </h1>

        <p>
          Discover unforgettable movies, explore every genre,
          and find the perfect film for tonight.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#movie-library">
            <Play size={16} fill="currentColor" />
            Browse movies
          </a>

          <a className="text-button" href="#top-movies">
            See top rated
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="hero-stat">
          <strong>{movieCount.toString().padStart(2, '0')}</strong>
          <span>movies to discover</span>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />

        <div className="hero-poster poster-back">
          <img
            src="https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohlc6v9jZOGH7b9jC.jpg"
            alt=""
          />
        </div>

        <div className="hero-poster poster-front">
          <img
            src="https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
            alt=""
          />
        </div>

        <div className="floating-rating">
          ★ <strong>8.8</strong>
          <small>TOP PICK</small>
        </div>
      </div>

      <div className="hero-bottom">
        <span>CURATED FOR MOVIE LOVERS</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  )
}

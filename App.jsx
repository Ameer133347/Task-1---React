
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TopMovies from './components/TopMovies.jsx'
import MovieSection from './components/MovieSection.jsx'
import Footer from './components/Footer.jsx'
import { movies } from './data/movies.js'

export default function App() {
  // Extract genres dynamically from movie data
  const genres = [...new Set(movies.map((movie) => movie.genre))]

  return (
    <div className="app-shell">
      <Header />

      <main>
        <Hero movieCount={movies.length} />

        <div className="content-container" id="movie-library">
          <TopMovies movies={movies} />

          <div className="library-heading">
            <span className="section-kicker">
              THE CINE LIST COLLECTION
            </span>

            <h2>
              Find your <span className="accent-text">genre.</span>
            </h2>

            <p>
              From edge-of-your-seat action to stories that stay with you.
            </p>
          </div>

          {genres.map((genre) => {
            const genreMovies = movies.filter(
              (movie) => movie.genre === genre
            )

            return (
              <MovieSection
                key={genre}
                genre={genre}
                movies={genreMovies}
              />
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}

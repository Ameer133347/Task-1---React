
import { Clapperboard, Film } from 'lucide-react'

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="CineList home">
        <span className="brand-icon">
          <Clapperboard size={21} />
        </span>

        <span>
          Cine<span>List</span>
        </span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#top-movies">Top movies</a>
        <a href="#movie-library">Browse movies</a>
      </nav>

      <a className="header-action" href="#movie-library">
        <Film size={16} />
        Explore films
      </a>
    </header>
  )
}

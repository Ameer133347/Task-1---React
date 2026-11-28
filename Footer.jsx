
import { Clapperboard, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand" href="#home">
        <span className="brand-icon">
          <Clapperboard size={19} />
        </span>

        <span>
          Cine<span>List</span>
        </span>
      </a>

      <p>
        Made for people who love a good story.
        <Heart size={13} fill="currentColor" />
      </p>

      <span className="copyright">
        © {new Date().getFullYear()} CineList. All rights reserved.
      </span>
    </footer>
  )
}

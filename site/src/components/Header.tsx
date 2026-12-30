import { REPO } from "../content"
import ThemeToggle from "./ThemeToggle"

export default function Header() {
  return (
    <header>
      <nav className="w" aria-label="Main">
        <a href="#top">Road to AI Engineer</a>
        <a href="#top">Phases</a>
        <a href="#routes">Routes</a>
        <a href="#library">Library</a>
        <a href="#interview">Interview</a>
        <a href={REPO}>GitHub</a>
        <ThemeToggle />
      </nav>
    </header>
  )
}

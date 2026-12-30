import { REPO } from "../content"
import { updated } from "../data"

function longDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number)
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <span>Road to AI Engineer.{updated && ` Links last updated ${longDate(updated)}.`}</span>
        <a href={REPO}>Read or fork the notes on GitHub</a>
      </div>
    </footer>
  )
}

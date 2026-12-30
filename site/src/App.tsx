import { useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Interview from "./components/Interview"
import Library from "./components/Library"
import PhasePanel from "./components/PhasePanel"
import PhaseRoad from "./components/PhaseRoad"
import Routes from "./components/Routes"
import StudyMethod from "./components/StudyMethod"
import type { LibraryFilter, Topic } from "./types"

export default function App() {
  const [phase, setPhase] = useState(0)
  const [filter, setFilter] = useState<LibraryFilter>({
    query: "",
    kind: "",
    topic: "math",
    showAll: false,
  })

  const showTopic = (topic: Topic) => {
    setFilter({ query: "", kind: "", topic, showAll: false })
    document.getElementById("topics")?.scrollIntoView({ block: "center" })
  }

  return (
    <>
      <Header />
      <main>
        <PhaseRoad selected={phase} onSelect={setPhase} />
        <PhasePanel index={phase} onShowTopic={showTopic} />
        <Routes />
        <Library filter={filter} onChange={setFilter} />
        <StudyMethod />
        <Interview />
      </main>
      <Footer />
    </>
  )
}

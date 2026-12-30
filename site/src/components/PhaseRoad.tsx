import { useRef, type KeyboardEvent } from "react"
import { phases } from "../content"

interface Props {
  selected: number
  onSelect: (index: number) => void
}

export default function PhaseRoad({ selected, onSelect }: Props) {
  const stones = useRef<HTMLDivElement>(null)

  const onKeyDown = (e: KeyboardEvent) => {
    const count = phases.length
    const target: Record<string, number> = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected + count - 1) % count,
      Home: 0,
      End: count - 1,
    }
    const index = target[e.key]
    if (index === undefined) return
    e.preventDefault()
    onSelect(index)
    stones.current?.querySelectorAll("button")[index].focus()
  }

  return (
    <section className="hero" id="top">
      <div className="w">
        <h1>Road to AI Engineer</h1>
        <p>
          For people who can already code but are new to machine learning. Start at phase 0 and take
          the phases in order. Pick a stone to see what each one asks of you.
        </p>
        <div className="scene">
          <Hills />
          <div className="verge" />
          <div className="road" />
          <div
            className="stones"
            role="tablist"
            aria-label="Roadmap phases"
            ref={stones}
            onKeyDown={onKeyDown}
          >
            {phases.map((phase, i) => (
              <button
                key={phase.name}
                id={`phase-tab-${i}`}
                type="button"
                role="tab"
                aria-controls="phase"
                aria-selected={i === selected}
                aria-label={`Phase ${i}: ${phase.name}, ${phase.weeks} weeks`}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => onSelect(i)}
              >
                <b>{i}</b>
                <span>
                  <i>{phase.name}</i>
                  {phase.weeks} wk
                </span>
              </button>
            ))}
          </div>
          <div
            className="car"
            style={{ transform: `translateX(${selected * 100}%)` }}
            aria-hidden="true"
          >
            <Car />
          </div>
        </div>
      </div>
    </section>
  )
}

function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
      <path
        fill="var(--far)"
        d="M0 130C130 60 240 50 360 105S600 160 730 80 980 20 1200 110V240H0Z"
      />
      <path
        fill="var(--near)"
        d="M0 190C160 120 300 150 450 185S760 130 900 165 1090 200 1200 150V240H0Z"
      />
    </svg>
  )
}

function Car() {
  return (
    <svg viewBox="0 0 78 34">
      <path fill="#d9362b" d="M4 25V17q0-4 5-5l9-1 9-8q2-2 6-2h15q4 0 7 3l8 8 8 2q5 1 5 6v5z" />
      <path fill="#a5231a" d="M4 20h72v5H4z" />
      <path fill="#cfeaf6" d="M23 11l7-6q1-1 3-1h6v7zM42 4h6q3 0 5 2l5 5H42z" />
      <circle cx="20" cy="26" r="7" fill="#15181b" />
      <circle cx="59" cy="26" r="7" fill="#15181b" />
      <circle cx="20" cy="26" r="3" fill="#c9ced2" />
      <circle cx="59" cy="26" r="3" fill="#c9ced2" />
      <path fill="#ffe27a" d="M72 14l3 1q1 1 1 4h-4z" />
    </svg>
  )
}

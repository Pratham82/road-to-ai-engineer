import { phases } from "../content"
import { library } from "../data"
import type { Topic } from "../types"
import ExternalLink from "./ExternalLink"

interface Props {
  index: number
  onShowTopic: (topic: Topic) => void
}

export default function PhasePanel({ index, onShowTopic }: Props) {
  const phase = phases[index]
  const { topic } = phase
  const count = library.filter(r => r.topic === topic).length

  return (
    <section
      className="band"
      id="phase"
      role="tabpanel"
      aria-labelledby={`phase-tab-${index}`}
      aria-live="polite"
    >
      <div className="w">
        <div className="ph">
          <h2>{phase.name}</h2>
          <span className="dim">
            Phase {index}, {phase.weeks} weeks{phase.optional && ", optional"}
          </span>
        </div>
        <p>{phase.summary}</p>
        <div className="cols">
          <div>
            <h3>Learn</h3>
            <ul>
              {phase.learn.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Use</h3>
            <ul>
              {phase.use.map(item => (
                <li key={item.title}>
                  <ExternalLink url={item.url}>{item.title}</ExternalLink>
                  <small>{item.note}</small>
                </li>
              ))}
            </ul>
          </div>
          <div>
            {phase.build && (
              <>
                <h3>Build</h3>
                <p className="build">{phase.build}</p>
              </>
            )}
            <h3>Move on when you can</h3>
            <ul>
              {phase.done.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="acts">
          {topic && (
            <button className="btn" type="button" onClick={() => onShowTopic(topic)}>
              See all {count} resources
            </button>
          )}
          <ExternalLink url={phase.notes}>Read the full phase notes</ExternalLink>
        </div>
      </div>
    </section>
  )
}

import { routes, sideTracks } from "../content"
import ExternalLink from "./ExternalLink"

const MONTHS = 24
const percent = (months: number) => `${(months / MONTHS) * 100}%`

export default function Routes() {
  return (
    <section className="band alt" id="routes">
      <div className="w">
        <h2>Four routes, by length</h2>
        <p className="lead">
          The phases above are the main route. The others suit a tighter deadline, an agent-focused
          role, or a degree-style pace. Hatched bars show the slower end of an estimate.
        </p>
        <div className="bars">
          {routes.map(route => (
            <div key={route.name} className={route.main ? "route main" : "route"}>
              <div>
                <h3>
                  <ExternalLink url={route.url}>{route.name}</ExternalLink>
                </h3>
                <small className="dim">{route.summary}</small>
              </div>
              <div>
                <b>{route.length}</b>
                <div className="bar">
                  <i style={{ width: percent(route.from) }} />
                  {route.to > route.from && (
                    <i
                      style={{ left: percent(route.from), width: percent(route.to - route.from) }}
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="axis" aria-hidden="true">
          <div />
          <div>
            <span>0</span>
            <span>6</span>
            <span>12</span>
            <span>18</span>
            <span>{MONTHS} months</span>
          </div>
        </div>

        <h2 className="next">Side roads worth taking</h2>
        <p className="lead">
          Optional courses that run beside the main phases and replace none of them. Marked steps
          are the short version.
        </p>
        <div className="side">
          {sideTracks.map(track => (
            <article key={track.name}>
              <h3>{track.name}</h3>
              <p>{track.summary}</p>
              <ol>
                {track.steps.map(step => (
                  <li key={step.title} className={step.pick ? "y" : undefined}>
                    <span>{step.title}</span>
                    <em>{step.tag}</em>
                  </li>
                ))}
              </ol>
              <ExternalLink url={track.url}>{`Open the ${track.name} track`}</ExternalLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

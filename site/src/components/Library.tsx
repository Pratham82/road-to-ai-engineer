import type { CSSProperties } from "react"
import { coreSix } from "../content"
import { library, newest } from "../data"
import type { CoreResource, Kind, LibraryFilter, Resource, Topic } from "../types"
import ExternalLink from "./ExternalLink"

const PAGE = 20
const KINDS: Kind[] = ["Course", "Video", "Book", "Paper", "Repo", "Site", "Post"]
const TOPICS: [Topic | "", string][] = [
  ["", "All"],
  ["math", "Math"],
  ["ml", "Machine learning"],
  ["dl", "Deep learning"],
  ["llm", "LLMs"],
  ["agents", "Agents"],
  ["general", "General"],
]

interface Props {
  filter: LibraryFilter
  onChange: (filter: LibraryFilter) => void
}

export default function Library({ filter, onChange }: Props) {
  const words = filter.query.trim().toLowerCase().split(/\s+/)
  const matches = library.filter(
    r =>
      (!filter.kind || r.kind === filter.kind) &&
      words.every(word => `${r.title} ${r.note}`.toLowerCase().includes(word)),
  )
  const inTopic = (topic: Topic | "") => (topic ? matches.filter(r => r.topic === topic) : matches)
  const results = inTopic(filter.topic)
  const visible = filter.showAll ? results : results.slice(0, PAGE)

  // Any new filter starts again from the first page.
  const update = (change: Partial<LibraryFilter>) =>
    onChange({ ...filter, showAll: false, ...change })

  return (
    <section className="band" id="library">
      <div className="w">
        <h2>If you only use six things</h2>
        <p className="lead">
          One resource per area. With projects and the official docs, these cover the foundation
          without overlapping courses.
        </p>
        <div className="six">
          {coreSix.map(item => (
            <CoreCard key={item.title} item={item} />
          ))}
        </div>

        <h2>The library</h2>
        <p className="lead">
          {library.length} courses, videos, books, repos and posts, sorted by the phase they help
          with.
        </p>
        <div className="find">
          <input
            id="search"
            type="search"
            placeholder="Search titles and notes"
            aria-label="Search the library"
            value={filter.query}
            onChange={e => update({ query: e.target.value, topic: "" })}
          />
          <select
            id="type"
            aria-label="Type of resource"
            value={filter.kind}
            onChange={e => update({ kind: e.target.value as Kind | "" })}
          >
            <option value="">All types</option>
            {KINDS.map(kind => (
              <option key={kind}>{kind}</option>
            ))}
          </select>
        </div>
        <div className="chips" id="topics" role="group" aria-label="Topic">
          {TOPICS.map(([topic, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={topic === filter.topic}
              onClick={() => update({ topic })}
            >
              {label}
              <span>{inTopic(topic).length}</span>
            </button>
          ))}
        </div>
        <small className="dim" role="status">
          {results.length
            ? `Showing ${visible.length} of ${results.length}`
            : "Nothing matches. Try another word, topic or type."}
        </small>
        <ul id="list">
          {visible.map(r => (
            <ResourceRow key={r.url || r.title} resource={r} />
          ))}
        </ul>
        {visible.length < results.length && (
          <button
            className="btn"
            id="more"
            type="button"
            onClick={() => onChange({ ...filter, showAll: true })}
          >
            Show all {results.length}
          </button>
        )}
      </div>
    </section>
  )
}

function CoreCard({ item }: { item: CoreResource }) {
  const style = { "--c": item.color } as CSSProperties
  const body = (
    <>
      {item.title}
      <small>{item.area}</small>
    </>
  )
  return item.url ? (
    <a href={item.url} target="_blank" rel="noopener" style={style}>
      {body}
    </a>
  ) : (
    <div style={style}>{body}</div>
  )
}

function ResourceRow({ resource: r }: { resource: Resource }) {
  return (
    <li>
      <small>{r.kind}</small>
      <div>
        {r.url ? <ExternalLink url={r.url}>{r.title}</ExternalLink> : <b>{r.title}</b>}
        {r.added && r.added === newest && <mark>New</mark>}
        {(r.note || r.extra.length > 0) && (
          <small>
            {r.note}
            {r.extra.map(x => (
              <span key={x.url}>
                {r.note && " · "}
                <ExternalLink url={x.url}>{x.title}</ExternalLink>
              </span>
            ))}
          </small>
        )}
      </div>
    </li>
  )
}

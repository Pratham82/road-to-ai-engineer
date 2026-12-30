import { REPO } from "../content"
import { interview } from "../data"

const total = interview.reduce((sum, topic) => sum + topic.count, 0)

export default function Interview() {
  return (
    <section className="band" id="interview">
      <div className="w">
        <h2>{total} interview questions</h2>
        <p className="lead">
          Work through a topic after you finish the matching phase. Aim for a 60 to 90 second spoken
          answer: intuition, then mechanism, then an example you built.
        </p>
        <ul className="q">
          {interview.map(topic => (
            <li key={topic.title}>
              <span>{topic.title}</span>
              <b>{topic.count}</b>
            </li>
          ))}
        </ul>
        <a href={`${REPO}/blob/master/study-tracker/interview-prep/README.md`}>
          Open the question bank
        </a>
      </div>
    </section>
  )
}

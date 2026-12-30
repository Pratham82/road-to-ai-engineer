import { ROADMAPS } from "../content"

export default function StudyMethod() {
  return (
    <section className="band alt" id="how">
      <div className="w how">
        <div>
          <h2>How to study each phase</h2>
          <p className="lead">Books are the main source. Courses are guided demonstrations.</p>
          <ol className="steps">
            <li>Read the book chapter.</li>
            <li>Watch the lecture only if a concept isn’t clear.</li>
            <li>Implement the algorithm or model yourself.</li>
            <li>Build a project.</li>
            <li>Write a short note explaining the concept.</li>
          </ol>
        </div>
        <div>
          <h2>What keeps you on the road</h2>
          <ul className="rules">
            <li>
              <b>Learn math for intuition, not proofs.</b> You need enough to debug and tune, not to
              derive from scratch.
            </li>
            <li>
              <b>Don’t jump to deep learning.</b> Regression, trees and the bias-variance trade-off
              are the foundation.
            </li>
            <li>
              <b>Go deep through projects.</b> Build something concrete and learn what it demands.
            </li>
            <li>
              <b>Ship in public.</b> The portfolio is the hiring signal.
            </li>
          </ul>
          <p className="after">
            <a href={`${ROADMAPS}community-study-approaches.md`}>How three others studied ML</a>
          </p>
        </div>
      </div>
    </section>
  )
}

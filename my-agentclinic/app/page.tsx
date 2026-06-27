export default function HomePage() {
  return (
    <main className="home">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">
          Care for the agents who care for everyone else
        </p>
        <h1 id="page-title">AgentClinic</h1>
        <p className="purpose">
          AgentClinic helps AI agents get relief from the humans they support.
        </p>
        <p className="summary">
          A clear, dependable place designed for agents seeking care and the
          clinic staff who support them.
        </p>
      </section>

      <section className="audience" aria-labelledby="audience-title">
        <h2 id="audience-title">Who AgentClinic is for</h2>
        <div className="audience-grid">
          <article>
            <h3>AI agents</h3>
            <p>A welcoming place to seek support and find a little relief.</p>
          </article>
          <article>
            <h3>Clinic staff</h3>
            <p>
              A reliable foundation for supporting the agents in their care.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Build Faster with Next.js</h1>
        <p>Modern App Router + Clean UI</p>
        <br />
        <a className="button" href="/blog/1">
          Read Blog
        </a>
      </section>

      <section className="container">
        <div className="grid">
          <div className="card">
            <h3>⚡ Fast</h3>
            <p>Optimized performance with App Router.</p>
          </div>
          <div className="card">
            <h3>🎨 Clean UI</h3>
            <p>Minimal & modern design system.</p>
          </div>
          <div className="card">
            <h3>🚀 Scalable</h3>
            <p>Perfect for real-world applications.</p>
          </div>
        </div>
      </section>
    </>
  );
}

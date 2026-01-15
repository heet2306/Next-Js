export default function BlogPost({ params }) {
  return (
    <div className="container">
      <h1 className="blog-title">Blog Post #{params.id}</h1>
      <p className="blog-meta">Published on Jan 2026</p>

      <div className="card">
        <p>
          This is a beautifully styled blog page using Next.js App Router.
        </p>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container">
        <article className="card">
          <h1>Page Not Found</h1>
          <p>The page you requested does not exist.</p>
          <Link href="/" className="button-primary">
            Return to Welcome
          </Link>
        </article>
      </div>
    </section>
  );
}

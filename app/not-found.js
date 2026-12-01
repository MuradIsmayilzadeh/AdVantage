import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container" style={{ textAlign: "center", maxWidth: 560 }}>
        <p className="h1 gradient-text" style={{ fontSize: "5rem", margin: 0 }}>404</p>
        <h1 className="h2">Page not found</h1>
        <p className="lead" style={{ margin: "0 auto 28px" }}>The page you are looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn btn-primary">Back to home</Link>
      </div>
    </main>
  );
}

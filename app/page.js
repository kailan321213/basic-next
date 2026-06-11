import Link from "next/link";

export default function Home() {
  return (
    <main className="home-shell">
      <Link className="home-link" href="/bison" aria-label="Go to the Bison mascot page">
        <span className="campus-mark">Lipscomb University</span>
        <h1>Purpose in purple and gold.</h1>
        <p>
          A simple Next.js homepage inspired by Lipscomb colors. Click anywhere
          to meet the Bison.
        </p>
        <span className="click-cue">Enter</span>
      </Link>
    </main>
  );
}

import Link from "next/link";
import LoginForm from "./login-form";

const highlights = [
  {
    title: "Email login",
    text: "A focused first screen that lets users start with just an address."
  },
  {
    title: "Neon storage",
    text: "The form can persist sign-ins to your Neon Postgres database."
  },
  {
    title: "Vercel ready",
    text: "The app stays simple to deploy, preview, and iterate on quickly."
  }
];

export default function Home() {
  return (
    <main className="login-shell">
      <header className="login-topbar">
        <Link className="brand-lockup" href="/">
          <span className="brand-mark">LU</span>
          <span>Basic Next</span>
        </Link>
        <nav className="topnav" aria-label="Secondary">
          <Link href="#login">Login</Link>
          <Link href="/bison">Bison</Link>
        </nav>
      </header>

      <section className="login-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="campus-mark">Lipscomb University Demo</span>
          <h1 id="hero-title">Sign in with your email.</h1>
          <p>
            A simple landing page for your deployed site, built for Vercel and
            connected to Neon for storing logins.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#login">
              Continue with email
            </a>
            <Link className="secondary-link" href="/bison">
              Meet the Bison
            </Link>
          </div>
        </div>

        <LoginForm />
      </section>

      <section className="highlight-band" aria-label="Project highlights">
        {highlights.map((item) => (
          <article className="highlight-card" key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

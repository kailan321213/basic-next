import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Bison Mascot | Lipscomb Demo"
};

export default function BisonPage() {
  return (
    <main className="bison-shell">
      <section className="bison-panel" aria-labelledby="bison-title">
        <div className="bison-art">
          <Image
            src="/bison-mark.svg"
            alt="Stylized bison mascot illustration"
            width={520}
            height={420}
            priority
          />
        </div>
        <div className="bison-copy">
          <span className="campus-mark">Bisons</span>
          <h1 id="bison-title">Meet the Bison</h1>
          <p>
            Strong, steady, and ready for the next charge. This demo page keeps
            the focus on a custom mascot-inspired bison mark in Lipscomb purple
            and gold.
          </p>
          <Link className="back-link" href="/">
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}

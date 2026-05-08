import styles from "./page.module.css";

const checklist = [
  {
    title: "Bootstrap 5 wired in",
    description:
      "Global styles and the JavaScript bundle are already connected.",
  },
  {
    title: "Code quality ready",
    description:
      "ESLint and Prettier are configured to work together without conflicts.",
  },
  {
    title: "Unit tests included",
    description:
      "Vitest and Testing Library are set up with jsdom for component tests.",
  },
];

const commands = ["pnpm dev", "pnpm lint", "pnpm format", "pnpm test"];

export default function Home() {
  return (
    <div className={styles.shell}>
      <main className="container py-4 py-md-5">
        <div className="row g-4">
          <section className="col-12 col-lg-7">
            <div
              className={`${styles.heroCard} h-100 rounded-4 p-4 p-md-5 shadow-sm`}
            >
              <span className="badge mb-3 rounded-pill border border-dark-subtle text-bg-light text-dark">
                Next.js 16 + TypeScript
              </span>
              <h1 className="display-5 mb-3 fw-semibold">
                Next.js starter is ready
              </h1>
              <p className="lead mb-4">
                Bootstrap, ESLint, Prettier, and Vitest are already connected so
                you can start building immediately.
              </p>
              <div className="mb-4 d-flex flex-wrap gap-2">
                <span className="badge text-bg-dark">App Router</span>
                <span className="badge text-bg-success">Bootstrap 5</span>
                <span className="badge text-bg-primary">Vitest</span>
                <span className="badge text-bg-secondary">pnpm</span>
              </div>
              <div className="d-flex flex-wrap gap-3">
                <a
                  className="btn btn-primary btn-lg"
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Next Docs
                </a>
                <a
                  className="btn btn-outline-dark btn-lg"
                  href="https://getbootstrap.com/docs/5.3/getting-started/introduction/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Bootstrap Guide
                </a>
              </div>
            </div>
          </section>

          <section className="col-12 col-lg-5">
            <div className={`${styles.sideCard} h-100 rounded-4 p-4 shadow-sm`}>
              <p className="mb-2 text-uppercase small fw-semibold">Run now</p>
              <div className="d-grid gap-3">
                {commands.map((command) => (
                  <code key={command} className={styles.command}>
                    {command}
                  </code>
                ))}
              </div>
              <p className="mb-0 mt-4 text-body-secondary">
                The first unit test checks that this starter screen renders
                correctly.
              </p>
            </div>
          </section>
        </div>

        <section className="row g-4 mt-1">
          {checklist.map((item) => (
            <div key={item.title} className="col-12 col-md-4">
              <article className={`${styles.featureCard} h-100 rounded-4 p-4`}>
                <h2 className="h5 mb-3">{item.title}</h2>
                <p className="mb-0 text-body-secondary">{item.description}</p>
              </article>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Portrait } from "@/components/Portrait";
import { PreviewLink } from "@/components/PreviewLink";
import { journalByYear, latestPhotos, monthLabel, photoCount } from "@/data/photos";
import { links, profile, projects, work, type Entry } from "@/data/site";

/** Work and Projects: the date on the left, what happened on the right. */
function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="timeline">
      {entries.map((e) => (
        <li key={`${e.when}-${e.role ?? ""}-${e.name}`}>
          <span className={`when${e.when === "Live" ? " is-live" : ""}`}>{e.when}</span>
          <div className="what">
            <p className="what-title">
              {e.role ? <>{e.role}, </> : null}
              {e.href ? (
                <a
                  className="inline-link"
                  href={e.href}
                  target="_blank"
                  rel="noopener"
                >
                  {e.name}
                </a>
              ) : (
                e.name
              )}
              {e.context ? <span className="muted"> · {e.context}</span> : null}
            </p>
            <p className="what-note">{e.note}</p>
            {e.stack ? <p className="what-stack">{e.stack.join(" · ")}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const latestYear = photoCount > 0 ? journalByYear()[0] : null;
  const recent = latestPhotos(4);

  return (
    <div className="home">
      <Portrait src="/portrait-cutout.png" sheet={latestYear} />

      <main id="main" className="intro">
        <h1>{profile.name}</h1>
        <p className="subline">
          {profile.study} at{" "}
          <PreviewLink href={profile.school.href} preview={profile.school.preview}>
            {profile.school.label}
          </PreviewLink>
        </p>
        <p className="bio muted">
          I go by Khai. I tutor Java, build full-stack web apps, and I’m transferring to a
          University of California in Fall 2027. I’m looking for a backend software engineering
          internship. Away from the keyboard I take a lot of photos, and keep one from every month
          in my{" "}
          <Link className="inline-link" href="/photos">
            photo journal
          </Link>
          .
        </p>

        <section aria-labelledby="work">
          <h2 id="work">Work</h2>
          <Timeline entries={work} />
        </section>

        <section aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <Timeline entries={projects} />
        </section>

        {/* Appears once the journal has its first photo. */}
        {recent.length > 0 && (
          <section aria-labelledby="lately">
            <div className="section-head">
              <h2 id="lately">Lately</h2>
              <Link href="/photos" className="more">
                Photo journal<span aria-hidden="true"> →</span>
              </Link>
            </div>
            <ul className="recent">
              {recent.map((photo) => (
                <li key={photo.month}>
                  <Link
                    href={`/photos#y${photo.month.slice(0, 4)}`}
                    className="recent-frame"
                    aria-label={`${monthLabel(photo.month)}: ${photo.alt}`}
                  >
                    <Image src={photo.src} alt="" fill sizes="110px" />
                  </Link>
                  <span className="recent-label">
                    {monthLabel(photo.month)}
                    {photo.place ? <span className="muted">{photo.place}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="footer">
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener" })}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

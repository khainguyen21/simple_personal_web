import { MonthSquares } from "@/components/MonthSquares";
import { Portrait } from "@/components/Portrait";
import { PreviewLink } from "@/components/PreviewLink";
import { Why } from "@/components/Why";
import { yearLabel } from "@/data/dates";
import { journal } from "@/data/journal";
import { groupByYear, monthName } from "@/data/months";
import { journalPreview, links, profile, projects, work, type Entry } from "@/data/site";

/** How many months of the journal show on this page. */
const RECENT_MONTHS = 6;

/** "Role, Place" for a job, or "Project, Hackathon". */
function EntryTitle({ entry: e }: { entry: Entry }) {
  return (
    <>
      {e.role ? `${e.role}, ` : null}
      {e.href ? (
        <PreviewLink href={e.href} preview={e.preview}>
          {e.name}
        </PreviewLink>
      ) : (
        e.name
      )}
      {e.context ? <span className="context">, {e.context}</span> : null}
    </>
  );
}

/** Work and Projects: the date on the left, what happened on the right. */
function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol>
      {entries.map((e) => (
        <li key={`${e.role ?? ""}-${e.name}`} className="row">
          {e.when === "live" ? (
            <span className="when is-live">Live</span>
          ) : (
            <span className="when">{yearLabel(e.when)}</span>
          )}
          <div>
            {e.reason ? (
              <Why name={e.name} reason={e.reason}>
                <EntryTitle entry={e} />
              </Why>
            ) : (
              <p className="title">
                <EntryTitle entry={e} />
              </p>
            )}
            <p className="muted">{e.note}</p>
            {e.stack ? <p className="stack">{e.stack.join(", ")}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const recent = groupByYear(journal, RECENT_MONTHS);

  return (
    <div className="page">
      <Portrait src="/portrait-cutout.png" />

      <main id="main">
        <h1>{profile.name}</h1>
        <p>
          {profile.study} at{" "}
          <PreviewLink href={profile.school.href} preview={profile.school.preview}>
            {profile.school.label}
          </PreviewLink>
        </p>
        <p className="bio">
          I go by Khai. I tutor Java, build full-stack web apps, and I’m transferring to a
          University of California in Fall 2027. I’m looking for a backend software engineering
          internship.
        </p>
        <ul className="links">
          {links.map((l) => (
            <li key={l.label}>
              <PreviewLink href={l.href} preview={l.preview}>
                {l.label}
              </PreviewLink>
            </li>
          ))}
        </ul>

        <section aria-labelledby="work">
          <h2 id="work">Work</h2>
          <Timeline entries={work} />
        </section>

        <section aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <Timeline entries={projects} />
        </section>

        {recent.length > 0 && (
          <section aria-labelledby="journal">
            <h2 id="journal">Journal</h2>
            <p className="muted">
              One sentence for every month.{" "}
              <PreviewLink href="/journal" preview={journalPreview}>
                Read all of it
              </PreviewLink>
            </p>
            {recent.map(({ year, written, entries }) => (
              <div key={year} className="year">
                <div className="row year-head">
                  <h3>{year}</h3>
                  <MonthSquares written={written} />
                </div>
                <ol>
                  {entries.map((entry) => (
                    <li key={entry.month} className="row">
                      <span className="when">{monthName(entry.month)}</span>
                      <p>{entry.note}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

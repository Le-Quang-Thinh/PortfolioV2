import { education, experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section className="section" id="experience">
      <h2>Experience</h2>
      <ol className="episodes" reversed>
        {experience.map((job, i) => (
          <li key={job.title}>
            <p className="episode">Episode {experience.length - i}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="period">{job.period}</p>
              {job.work.map(({ label, items }) => (
                <div className="work" key={label ?? job.title}>
                  {label && <h4>{label}</h4>}
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="stack">{job.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="education">{education}</p>
    </section>
  );
}

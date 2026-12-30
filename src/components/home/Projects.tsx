import { BundleGauge } from "@/components/home/BundleGauge";
import { otherProjects, tvApps, websites } from "@/data/portfolio";

function Names({ names }: { names: string[] }) {
  return (
    <ul className="names">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <>
      <section className="section night" id="projects">
        <h2>{tvApps.title}</h2>
        <p className="lead">{tvApps.description}</p>
        <Names names={tvApps.names} />
        <BundleGauge {...tvApps.bundle} />
      </section>
      <section className="section">
        <h2>{websites.title}</h2>
        <p className="lead">{websites.description}</p>
        <Names names={websites.names} />
        <div className="others">
          {otherProjects.map((project) => (
            <div key={project.title}>
              <h3>{project.title}</h3>
              <p className="muted">{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

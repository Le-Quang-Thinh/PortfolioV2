import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section className="section night" id="skills">
      <h2>Skills</h2>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

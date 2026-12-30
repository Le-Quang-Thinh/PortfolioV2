import { profile } from "@/data/portfolio";

export function Ending() {
  return (
    <footer className="ending" id="contact">
      <div className="ending-sky" aria-hidden="true" />
      <h2>To be continued</h2>
      <a className="ending-email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <ul className="ending-links">
        <li>
          <a href={profile.phone.href}>{profile.phone.label}</a>
        </li>
        <li>
          <a href={profile.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={profile.github}>GitHub</a>
        </li>
        <li>
          <a href={profile.cv} download>
            Download CV
          </a>
        </li>
        <li>{profile.city}</li>
      </ul>
    </footer>
  );
}

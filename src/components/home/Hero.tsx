import type { CSSProperties } from "react";
import { HeroScene } from "@/components/home/HeroScene";
import { profile } from "@/data/portfolio";

/** The name, one span per letter, so the letters can rise one after another. */
function Letters({ text }: { text: string }) {
  let index = 0;
  return text
    .normalize("NFC")
    .split(" ")
    .map((word) => (
      <span className="word" key={word} aria-hidden="true">
        {[...word].map((letter) => (
          <span className="letter" key={index} style={{ "--i": index++ } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    ));
}

export function Hero() {
  return (
    <header className="hero">
      <HeroScene />
      <nav className="nav" aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a className="nav-email" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </nav>
      <div className="hero-title" data-hero-title>
        <p className="hero-ja" lang="ja">
          {profile.nameInJapanese}
        </p>
        <h1 aria-label={profile.name}>
          <Letters text={profile.name} />
        </h1>
        <p className="hero-role">{profile.role}</p>
      </div>
    </header>
  );
}

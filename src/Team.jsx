import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Dương Quốc Hòa",
    "role": "Process modeling",
    "bio": "Studies how historical events can help teams test agent handoffs and exception paths.",
    "image": "/team-portraits/duong-quoc-hoa.jpg"
  },
  {
    "name": "Đỗ An Nhiên",
    "role": "Research & evaluation",
    "bio": "Defines how an operations reviewer can see where a scenario is supported by evidence and where it remains uncertain.",
    "image": "/team-portraits/do-an-nhien.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-flowbacktest" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Vinh, Nghệ An, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the FlowBackTest team</Heading>
          <p>Two perspectives on testing process changes before rollout.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}

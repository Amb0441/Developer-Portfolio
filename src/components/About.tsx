import { Experience } from './Experience';

export function About() {
  return (
    <section id="about" className="night">
      <div className="wrap">
        <h2>From building PCs to building software</h2>
        <div className="about">
          <img
            className="about__photo"
            src="/graduation.webp"
            width="802"
            height="1024"
            alt="Anthony Ballestra in his graduation gown and hood"
            loading="lazy"
          />
          <div className="about__text">
            <p className="lead">
              I started in 2020, building and repairing computers. I have since earned an IT degree from the University of
              the Cordilleras and moved on to building software.
            </p>
            <Experience />
          </div>
        </div>
      </div>
    </section>
  );
}

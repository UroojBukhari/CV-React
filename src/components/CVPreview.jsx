import React from 'react';

function Header({ personal }) {
  return (
    <div className="cv-header">
      <h2 className="name">{personal.fullName}</h2>
      <p className="title">{personal.title}</p>
      <div className="contacts">
        <span>{personal.email}</span>
        <span>{personal.phone}</span>
        <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </div>
  );
}

export default function CVPreview({ data }) {
  const { personal, education, experience, skills } = data;
  return (
    <div className="cv-preview">
      <Header personal={personal} />
      <section>
        <h3>Professional Summary</h3>
        <p>{personal.summary}</p>
      </section>

      <section>
        <h3>Experience</h3>
        {experience.map((ex, i) => (
          <div className="item" key={i}>
            <div className="item-head"><strong>{ex.role}</strong> — {ex.company} <span className="date">{ex.from} — {ex.to}</span></div>
            <div className="item-body">{ex.details}</div>
          </div>
        ))}
      </section>

      <section>
        <h3>Education</h3>
        {education.map((ed, i) => (
          <div className="item" key={i}>
            <div className="item-head"><strong>{ed.degree}</strong> — {ed.school} <span className="date">{ed.from} — {ed.to}</span></div>
          </div>
        ))}
      </section>

      <section>
        <h3>Skills</h3>
        <ul className="skills">
          {skills.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </section>
    </div>
  );
}

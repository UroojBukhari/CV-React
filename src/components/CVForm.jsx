import React from 'react';

export default function CVForm({ data, onChange }) {
  function updatePersonal(field, value) {
    const newData = { ...data, personal: { ...data.personal, [field]: value } };
    onChange(newData);
  }

  function updateArray(section, index, field, value) {
    const copy = JSON.parse(JSON.stringify(data));
    copy[section][index][field] = value;
    onChange(copy);
  }

  function addItem(section) {
    const copy = JSON.parse(JSON.stringify(data));
    if (section === 'education') copy.education.push({ school: '', degree: '', from: '', to: '' });
    if (section === 'experience') copy.experience.push({ company: '', role: '', from: '', to: '', details: '' });
    onChange(copy);
  }

  function removeItem(section, index) {
    const copy = JSON.parse(JSON.stringify(data));
    copy[section].splice(index, 1);
    onChange(copy);
  }

  function addSkill(skill) {
    if (!skill) return;
    const copy = { ...data, skills: [...data.skills, skill] };
    onChange(copy);
  }

  function removeSkill(i) {
    const copy = JSON.parse(JSON.stringify(data));
    copy.skills.splice(i, 1);
    onChange(copy);
  }

  return (
    <div className="form">
      <h2>Personal</h2>
      <label>Full name<input value={data.personal.fullName} onChange={e => updatePersonal('fullName', e.target.value)} /></label>
      <label>Title<input value={data.personal.title} onChange={e => updatePersonal('title', e.target.value)} /></label>
      <label>Email<input value={data.personal.email} onChange={e => updatePersonal('email', e.target.value)} /></label>
      <label>Phone<input value={data.personal.phone} onChange={e => updatePersonal('phone', e.target.value)} /></label>
      <label>LinkedIn<input value={data.personal.linkedin} onChange={e => updatePersonal('linkedin', e.target.value)} /></label>
      <label>Summary<textarea value={data.personal.summary} onChange={e => updatePersonal('summary', e.target.value)} /></label>

      <h2>Education</h2>
      {data.education.map((ed, i) => (
        <div key={i} className="card">
          <label>School<input value={ed.school} onChange={e => updateArray('education', i, 'school', e.target.value)} /></label>
          <label>Degree<input value={ed.degree} onChange={e => updateArray('education', i, 'degree', e.target.value)} /></label>
          <label>From<input value={ed.from} onChange={e => updateArray('education', i, 'from', e.target.value)} /></label>
          <label>To<input value={ed.to} onChange={e => updateArray('education', i, 'to', e.target.value)} /></label>
          <button className="small" onClick={() => removeItem('education', i)}>Remove</button>
        </div>
      ))}
      <button onClick={() => addItem('education')}>Add Education</button>

      <h2>Experience</h2>
      {data.experience.map((ex, i) => (
        <div key={i} className="card">
          <label>Company<input value={ex.company} onChange={e => updateArray('experience', i, 'company', e.target.value)} /></label>
          <label>Role<input value={ex.role} onChange={e => updateArray('experience', i, 'role', e.target.value)} /></label>
          <label>From<input value={ex.from} onChange={e => updateArray('experience', i, 'from', e.target.value)} /></label>
          <label>To<input value={ex.to} onChange={e => updateArray('experience', i, 'to', e.target.value)} /></label>
          <label>Details<textarea value={ex.details} onChange={e => updateArray('experience', i, 'details', e.target.value)} /></label>
          <button className="small" onClick={() => removeItem('experience', i)}>Remove</button>
        </div>
      ))}
      <button onClick={() => addItem('experience')}>Add Experience</button>

      <h2>Skills</h2>
      <div className="skills-input">
        <input id="skill-input" placeholder="Type a skill and press Add" />
        <button onClick={() => {
          const el = document.getElementById('skill-input');
          addSkill(el.value.trim());
          el.value = '';
        }}>Add</button>
      </div>
      <ul className="skills-list">
        {data.skills.map((s, i) => (
          <li key={i}>{s} <button className="small" onClick={() => removeSkill(i)}>x</button></li>
        ))}
      </ul>
    </div>
  );
}

'use client';
import { useState } from 'react';
import { waLink, mailLink, TYPES } from '@/lib/config';

export default function ContactForm() {
  const [f, setF] = useState({ name: '', type: TYPES[0], date: '', note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const text = `Hi, I'm ${f.name || '(name)'}. I'd like to discuss a ${f.type} project${f.date ? ', starting around ' + f.date : ''}. ${f.note}`.trim();
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <label>Your name<input value={f.name} onChange={set('name')} required /></label>
      <label>Type of project
        <select value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Planned start<input type="date" value={f.date} onChange={set('date')} /></label>
      <label>Plot size, location or budget<textarea rows={3} value={f.note} onChange={set('note')} /></label>
      <div className="btns">
        <a className="btn fill" href={waLink(text)} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
        <a className="btn line" href={mailLink('Project enquiry: ' + f.type, text)}>Send by email</a>
      </div>
    </form>
  );
}

import React, { useMemo, useState } from 'react';

const DEFAULT_CARD = {
  name: 'Jean de Dieu Ndayisaba', role: 'Network Engineer', location: 'Copenhagen',
  bio: 'Infrastructure, networks and security.', email: 'jean@example.com', phone: '+45 00 00 00 00',
  primaryLabel: 'Connect on LinkedIn', primaryUrl: 'https://www.linkedin.com/',
  links: [
    { id: 1, label: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'in' },
    { id: 2, label: 'Instagram', url: 'https://www.instagram.com/', icon: 'ig' },
    { id: 3, label: 'GitHub', url: 'https://github.com/', icon: 'gh' },
    { id: 4, label: 'Website', url: 'https://example.com/', icon: '↗' },
  ],
  workHistory: [
    { period: '2024 — now', title: 'Network Engineer', company: 'DFDS A/S' },
    { period: '2021 — 2024', title: 'Network Consultant', company: 'Mansoft A/S' },
    { period: '2018 — 2021', title: 'Infrastructure Apprentice', company: 'Agnitio A/S' },
  ],
};

function saveVCard(card) {
  const vcard = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${card.name}`, `TITLE:${card.role}`,
    `ADR;TYPE=WORK:;;${card.location}`, `TEL;TYPE=CELL:${card.phone}`, `EMAIL:${card.email}`,
    `URL:${card.primaryUrl}`, 'END:VCARD'].join('\n');
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a'); anchor.href = url;
  anchor.download = `${card.name.toLowerCase().replace(/\s+/g, '-')}.vcf`; anchor.click();
  URL.revokeObjectURL(url);
}

function App() {
  const [card, setCard] = useState(DEFAULT_CARD); const [draft, setDraft] = useState(DEFAULT_CARD);
  const [mode, setMode] = useState('card'); const [status, setStatus] = useState('');
  const shareUrl = useMemo(() => `${window.location.origin}/p/jean`, []);
  const updateDraft = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const flash = (message) => { setStatus(message); window.setTimeout(() => setStatus(''), 2400); };
  const shareCard = async () => {
    if (navigator.share) { try { await navigator.share({ title: card.name, text: `${card.name} — ${card.role}`, url: shareUrl }); return; } catch { return; } }
    try { await navigator.clipboard.writeText(shareUrl); flash('Card link copied'); } catch { setStatus(shareUrl); }
  };
  const saveDraft = () => { setCard({ ...draft, links: draft.links.filter((link) => link.label && link.url) }); setMode('card'); flash('Card published'); };
  const addLink = () => setDraft((current) => ({ ...current, links: [...current.links, { id: Date.now(), label: 'New link', url: 'https://', icon: '↗' }] }));
  const updateLink = (id, field, value) => setDraft((current) => ({ ...current, links: current.links.map((link) => (link.id === id ? { ...link, [field]: value } : link)) }));
  const removeLink = (id) => setDraft((current) => ({ ...current, links: current.links.filter((link) => link.id !== id) }));

  if (mode === 'edit') return <main className="app-shell edit-shell">
    <header className="topbar"><button className="text-button" onClick={() => setMode('card')}>Cancel</button><strong>Edit BizCard</strong><button className="primary-small" onClick={saveDraft}>Publish</button></header>
    <section className="editor-preview"><BizCard card={draft} compact /></section>
    <section className="editor-panel"><p className="eyebrow">YOUR CARD</p><h1>Make the first impression useful.</h1>
      <label>Name<input value={draft.name} onChange={(event) => updateDraft('name', event.target.value)} /></label>
      <label>Role or short identity<input value={draft.role} onChange={(event) => updateDraft('role', event.target.value)} /></label>
      <label>Location<input value={draft.location} onChange={(event) => updateDraft('location', event.target.value)} /></label>
      <label>Short description<textarea rows="2" value={draft.bio} onChange={(event) => updateDraft('bio', event.target.value)} /></label>
      <label>Email<input type="email" value={draft.email} onChange={(event) => updateDraft('email', event.target.value)} /></label>
      <label>Phone<input value={draft.phone} onChange={(event) => updateDraft('phone', event.target.value)} /></label>
      <div className="section-heading"><div><p className="eyebrow">DESTINATIONS</p><h2>Socials and pages</h2></div><button className="text-button" onClick={addLink}>+ Add link</button></div>
      {draft.links.map((link) => <div className="link-editor" key={link.id}><input aria-label="Link label" value={link.label} onChange={(event) => updateLink(link.id, 'label', event.target.value)} /><input aria-label="Link URL" value={link.url} onChange={(event) => updateLink(link.id, 'url', event.target.value)} /><button className="remove-button" onClick={() => removeLink(link.id)} aria-label={`Remove ${link.label}`}>×</button></div>)}
      <p className="editor-note">People see familiar actions on the card. The assistant is for questions beyond those actions.</p>
    </section>
  </main>;

  return <main className="app-shell"><header className="topbar public-topbar"><div className="brand-mark"><span className="brand-icon">B</span><strong>BizCard</strong></div><div className="top-actions"><button className="ghost-button" onClick={shareCard}>Share</button><button className="primary-small" onClick={() => { setDraft(card); setMode('edit'); }}>Edit</button></div></header>
    <section className="hero-card-section"><BizCard card={card} onStatus={flash} onShare={shareCard} shareUrl={shareUrl} /></section>{status && <div className="toast" role="status">{status}</div>}</main>;
}

function BizCard({ card, compact = false, onStatus = () => {}, onShare = () => {}, shareUrl = '' }) {
  const [panel, setPanel] = useState(null); const [query, setQuery] = useState(''); const [answer, setAnswer] = useState('');
  const closePanel = () => { setPanel(null); setQuery(''); setAnswer(''); };
  const ask = (event) => {
    event.preventDefault(); const text = query.trim().toLowerCase(); if (!text) return;
    if (text.includes('call') || text.includes('phone')) setAnswer(`Call ${card.name} at ${card.phone}.`);
    else if (text.includes('email') || text.includes('mail')) setAnswer(`Email ${card.name} at ${card.email}.`);
    else if (text.includes('work') || text.includes('history')) setPanel('history');
    else if (text.includes('social') || text.includes('linkedin') || text.includes('github')) setPanel('socials');
    else setAnswer(`You can contact ${card.name}, view the social profiles or open the work history from this card.`);
    setQuery('');
  };
  const openAction = (label) => {
    if (label === 'call') window.location.href = `tel:${card.phone}`;
    if (label === 'email') window.location.href = `mailto:${card.email}`;
  };
  const panelTitle = panel === 'socials' ? 'Socials' : panel === 'history' ? 'Work history' : panel === 'contact' ? 'Contact' : 'Ask BizCard';

  return <article className={`biz-card ${compact ? 'compact' : ''} ${panel ? 'panel-open' : ''}`}>
    {!compact && <div className="card-quick-actions" aria-label="Quick actions"><button onClick={() => openAction('call')} title="Call" aria-label="Call"><span>⌕</span><small>Call</small></button><button onClick={() => openAction('email')} title="Email" aria-label="Email"><span>✉</span><small>Email</small></button><button onClick={onShare} title="Share" aria-label="Share"><span>↗</span><small>Share</small></button></div>}
    <div className="card-copy"><p className="card-role">{card.role}</p><h2>{card.name}</h2><p>{card.location}</p></div>
    {!compact && <div className="social-icons" aria-label="Social profiles">{card.links.map((link) => <a key={link.id} href={link.url} target="_blank" rel="noreferrer" title={link.label} aria-label={link.label}>{link.icon}</a>)}</div>}
    {!compact && <div className="card-navigation"><button onClick={() => setPanel('contact')}><span>◉</span><small>Contact</small></button><button onClick={() => setPanel('history')}><span>≋</span><small>Work history</small></button><button onClick={() => setPanel('ask')}><span>✦</span><small>Ask</small></button></div>}
    {panel && <div className="card-panel"><div className="panel-header"><div><span className="panel-kicker">BIZCARD</span><h3>{panelTitle}</h3></div><button onClick={closePanel} aria-label="Close">×</button></div>
      {panel === 'socials' && <div className="panel-socials">{card.links.map((link) => <a key={link.id} href={link.url} target="_blank" rel="noreferrer"><span>{link.icon}</span><small>{link.label}</small></a>)}</div>}
      {panel === 'contact' && <div className="contact-panel"><button onClick={() => openAction('call')}><span>⌕</span><div><strong>{card.phone}</strong><small>Call</small></div></button><button onClick={() => openAction('email')}><span>✉</span><div><strong>{card.email}</strong><small>Email</small></div></button><button onClick={() => saveVCard(card)}><span>＋</span><div><strong>Save contact</strong><small>Download vCard</small></div></button></div>}
      {panel === 'history' && <div className="history-panel">{card.workHistory.map((item) => <div className="history-item" key={`${item.period}-${item.company}`}><span>{item.period}</span><div><strong>{item.title}</strong><small>{item.company}</small></div></div>)}</div>}
      {panel === 'ask' && <div className="ask-panel">{answer ? <p className="ask-answer">{answer}</p> : <p className="ask-intro">Ask about Jean’s contact details, socials or work history.</p>}<form className="assistant-input" onSubmit={ask}><input aria-label="Ask BizCard a question" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about this card…" /><button aria-label="Send question" type="submit">↑</button></form></div>}
    </div>}
  </article>;
}

export default App;

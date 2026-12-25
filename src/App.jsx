import React, { useMemo, useState } from 'react';

const DEFAULT_CARD = {
  name: 'Jean de Dieu Ndayisaba', role: 'Network Engineer', location: 'Copenhagen',
  bio: 'Infrastructure, networks and security.', email: 'jean@example.com', phone: '+45 00 00 00 00',
  primaryLabel: 'Connect on LinkedIn', primaryUrl: 'https://www.linkedin.com/',
  links: [
    { id: 1, label: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'in' },
    { id: 2, label: 'GitHub', url: 'https://github.com/', icon: 'gh' },
    { id: 3, label: 'Website', url: 'https://example.com/', icon: '↗' },
  ],
};

const QUESTION_CARDS = [
  { id: 'contact', icon: '↗', label: 'Contact Jean', prompt: 'Here are the quickest ways to reach Jean.', actions: ['Email', 'Call', 'Save contact'] },
  { id: 'about', icon: '✦', label: 'What does he do?', prompt: 'Jean is a Network Engineer focused on infrastructure, networks and security.', actions: ['Save contact', 'Connect on LinkedIn'] },
  { id: 'work', icon: '◌', label: 'See his work', prompt: 'Explore Jean’s professional work and technical projects.', actions: ['LinkedIn', 'GitHub', 'Website'] },
  { id: 'online', icon: '◎', label: 'Find him online', prompt: 'Choose the place that is most useful to you.', actions: ['LinkedIn', 'GitHub', 'Website'] },
];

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
  const [mode, setMode] = useState('card'); const [status, setStatus] = useState(''); const [showQr, setShowQr] = useState(false);
  const shareUrl = useMemo(() => `${window.location.origin}/p/jean`, []);
  const updateDraft = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const flash = (message) => { setStatus(message); window.setTimeout(() => setStatus(''), 2400); };
  const shareCard = async () => { try { await navigator.clipboard.writeText(shareUrl); flash('Card link copied'); } catch { setStatus(shareUrl); } };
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
      <p className="editor-note">People will not see a link list. BizCard Assistant will reveal the right destination when they ask.</p>
    </section>
  </main>;

  return <main className="app-shell"><header className="topbar public-topbar"><div className="brand-mark"><span className="brand-icon">B</span><strong>BizCard</strong></div><div className="top-actions"><button className="ghost-button" onClick={shareCard}>Share</button><button className="primary-small" onClick={() => { setDraft(card); setMode('edit'); }}>Edit</button></div></header>
    <section className="hero-card-section"><BizCard card={card} onStatus={flash} /><div className="card-actions"><button className="primary-action" onClick={() => saveVCard(card)}>Save contact</button><button className="secondary-action" onClick={() => setShowQr((value) => !value)}>{showQr ? 'Hide QR' : 'Share QR'}</button></div>{showQr && <div className="qr-placeholder"><div className="qr-pattern" aria-hidden="true">▦</div><div><strong>Scan to open this BizCard</strong><span>{shareUrl}</span></div></div>}</section>{status && <div className="toast" role="status">{status}</div>}</main>;
}

function BizCard({ card, compact = false, onStatus = () => {} }) {
  const [assistantState, setAssistantState] = useState('resting');
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(null);
  const chooseQuestion = (question) => { setAnswer(question); setAssistantState('answer'); };
  const ask = (event) => {
    event.preventDefault(); const text = query.trim().toLowerCase(); if (!text) return;
    const match = text.includes('contact') || text.includes('reach') || text.includes('email') || text.includes('call') ? 'contact'
      : text.includes('work') || text.includes('project') || text.includes('github') ? 'work'
        : text.includes('online') || text.includes('social') || text.includes('linkedin') ? 'online' : 'about';
    chooseQuestion(QUESTION_CARDS.find((item) => item.id === match)); setQuery('');
  };
  const action = (label) => {
    if (label === 'Email') window.location.href = `mailto:${card.email}`;
    else if (label === 'Call') window.location.href = `tel:${card.phone}`;
    else if (label === 'Save contact') saveVCard(card);
    else { const link = card.links.find((item) => item.label.toLowerCase() === label.toLowerCase()); const destination = label === card.primaryLabel ? card.primaryUrl : link?.url; if (destination) window.open(destination, '_blank', 'noopener,noreferrer'); else onStatus(`${label} is not connected yet`); }
  };
  const closeAssistant = () => { setAssistantState('resting'); setAnswer(null); setQuery(''); };

  return <article className={`biz-card ${compact ? 'compact' : ''} ${assistantState !== 'resting' ? 'assistant-open' : ''}`}>
    <div className="card-topline"><span>BizCard</span><span>{card.location}</span></div><div className="avatar">{card.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
    <div className="card-copy"><p className="card-role">{card.role}</p><h2>{card.name}</h2><p>{card.location}</p></div><div className="card-footer"><span>Digital business card</span><span>↗</span></div>
    {!compact && <div className={`assistant-core ${assistantState}`}>
      <div className="assistant-orbit orbit-one" /><div className="assistant-orbit orbit-two" />
      <div className="assistant-heading"><span className="assistant-spark">✦</span><div><strong>BizCard Assistant</strong><span>{assistantState === 'resting' ? 'Ask for what you need' : answer?.label || 'Choose a question'}</span></div>{assistantState !== 'resting' && <button className="assistant-close" onClick={closeAssistant} aria-label="Close assistant">×</button>}</div>
      {assistantState === 'resting' && <button className="assistant-trigger" onClick={() => setAssistantState('questions')}><span>Ask BizCard</span><span className="trigger-arrow">↗</span></button>}
      {assistantState === 'questions' && <div className="question-grid" aria-label="Suggested questions">{QUESTION_CARDS.map((question) => <button className="question-card" key={question.id} onClick={() => chooseQuestion(question)}><span className="question-icon">{question.icon}</span><span>{question.label}</span><span className="question-arrow">↗</span></button>)}</div>}
      {assistantState === 'answer' && answer && <div className="answer-view"><p>{answer.prompt}</p><div className="answer-actions">{answer.actions.map((label) => <button key={label} onClick={() => action(label)}>{label}<span>↗</span></button>)}</div><button className="back-to-questions" onClick={() => { setAssistantState('questions'); setAnswer(null); }}>Show another question</button></div>}
      {assistantState !== 'resting' && <form className="assistant-input" onSubmit={ask}><input aria-label="Ask BizCard a question" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask anything about Jean…" /><button aria-label="Send question" type="submit">↑</button></form>}
    </div>}
  </article>;
}

export default App;

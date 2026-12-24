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
  const shareCard = async () => { try { await navigator.clipboard.writeText(shareUrl); setStatus('Card link copied'); } catch { setStatus(shareUrl); } window.setTimeout(() => setStatus(''), 2400); };
  const saveDraft = () => { setCard({ ...draft, links: draft.links.filter((link) => link.label && link.url) }); setMode('card'); setStatus('Card published'); window.setTimeout(() => setStatus(''), 2400); };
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
      <div className="section-heading"><div><p className="eyebrow">LINK HUB</p><h2>Socials and pages</h2></div><button className="text-button" onClick={addLink}>+ Add link</button></div>
      {draft.links.map((link) => <div className="link-editor" key={link.id}><input aria-label="Link label" value={link.label} onChange={(event) => updateLink(link.id, 'label', event.target.value)} /><input aria-label="Link URL" value={link.url} onChange={(event) => updateLink(link.id, 'url', event.target.value)} /><button className="remove-button" onClick={() => removeLink(link.id)} aria-label={`Remove ${link.label}`}>×</button></div>)}
      <div className="section-heading"><div><p className="eyebrow">PRIMARY ACTION</p><h2>What should people do next?</h2></div></div>
      <label>Button label<input value={draft.primaryLabel} onChange={(event) => updateDraft('primaryLabel', event.target.value)} /></label>
      <label>Button URL<input value={draft.primaryUrl} onChange={(event) => updateDraft('primaryUrl', event.target.value)} /></label>
    </section>
  </main>;

  return <main className="app-shell"><header className="topbar public-topbar"><div className="brand-mark"><span className="brand-icon">B</span><strong>BizCard</strong></div><div className="top-actions"><button className="ghost-button" onClick={shareCard}>Share</button><button className="primary-small" onClick={() => { setDraft(card); setMode('edit'); }}>Edit</button></div></header>
    <section className="hero-card-section"><BizCard card={card} /><div className="card-actions"><button className="primary-action" onClick={() => saveVCard(card)}>Save contact</button><button className="secondary-action" onClick={() => setShowQr((value) => !value)}>{showQr ? 'Hide QR' : 'Show QR'}</button></div>{showQr && <div className="qr-placeholder"><div className="qr-pattern" aria-hidden="true">▦</div><div><strong>Scan to open this BizCard</strong><span>{shareUrl}</span></div></div>}</section>
    <section className="link-hub"><div className="hub-heading"><div><p className="eyebrow">LINK HUB</p><h2>Find Jean online</h2></div><span className="link-count">{card.links.length} links</span></div><p className="bio">{card.bio}</p><a className="primary-link" href={card.primaryUrl} target="_blank" rel="noreferrer">{card.primaryLabel}<span>↗</span></a><div className="links-list">{card.links.map((link) => <a className="link-row" key={link.id} href={link.url} target="_blank" rel="noreferrer"><span className="link-icon">{link.icon}</span><span>{link.label}</span><span className="row-arrow">↗</span></a>)}</div><div className="contact-row"><a href={`mailto:${card.email}`}>Email</a><a href={`tel:${card.phone}`}>Call</a><button onClick={() => saveVCard(card)}>Save contact</button></div></section>{status && <div className="toast" role="status">{status}</div>}</main>;
}

function BizCard({ card, compact = false }) { return <article className={`biz-card ${compact ? 'compact' : ''}`}><div className="card-topline"><span>BizCard</span><span>{card.location}</span></div><div className="avatar">{card.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div><div className="card-copy"><p className="card-role">{card.role}</p><h2>{card.name}</h2><p>{card.location}</p></div><div className="card-footer"><span>Digital business card</span><span>↗</span></div></article>; }

export default App;

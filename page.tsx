'use client';

import { FormEvent, useState } from 'react';

type Message = { role: 'user' | 'assistant'; content: string };
type View = 'explore' | 'plans';
const starters = [
  { icon: '⌘', title: 'Explore an idea', prompt: 'Help me explore an interesting idea and its possibilities.' },
  { icon: '⌁', title: 'Learn something', prompt: 'Teach me a fascinating topic step by step.' },
  { icon: '</>', title: 'Build with code', prompt: 'Help me plan and build a small software project.' },
  { icon: '✳', title: 'Solve a problem', prompt: 'Help me break down a difficult problem and solve it.' },
];

const plans = [
  {
    name: 'STARTER', price: 'FREE', period: 'forever', label: 'For everyone',
    description: 'A real AI companion for everyday questions, learning and creativity.',
    features: ['Everyday AI chat', 'Access to available free models', 'Standard response speed', 'Basic chat history', 'A fair daily usage allowance'],
    action: 'Current launch tier', style: 'starter-plan',
  },
  {
    name: 'PREMIUM', price: '₹299', period: '/ month (proposed)', label: 'For power users',
    description: 'More room to think, create and get work done without hitting limits as quickly.',
    features: ['Everything in Starter', 'Higher daily message allowance', 'Access to more capable models', 'Longer conversations', 'Research and file tools when available', 'Faster queue when supported'],
    action: 'Coming soon', style: 'premium-plan',
  },
  {
    name: 'SUPER PREMIUM', price: '₹799', period: '/ month (proposed)', label: 'Maximum capability',
    description: 'The most capable Unexplored experience for demanding projects and deep work.',
    features: ['Everything in Premium', 'Highest usage allowance', 'Priority access to advanced models', 'Expanded research and file limits', 'Voice and image tools as they launch', 'Priority support (planned)'],
    action: 'Coming soon', style: 'super-plan',
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState<View>('explore');

  async function send(text = input) {
    const prompt = text.trim();
    if (!prompt || busy) return;
    const next = [...messages, { role: 'user' as const, content: prompt }];
    setMessages(next); setInput(''); setBusy(true); setError(''); setView('explore');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
      setMessages([...next, { role: 'assistant', content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally { setBusy(false); }
  }

  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); void send(); }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#top" onClick={() => setView('explore')}><span className="brand-mark">U</span><span>UNEXPLORED</span></a>
        <button className="new-chat" onClick={() => { setMessages([]); setError(''); setView('explore'); }}>＋ <span>New exploration</span></button>
        <div className="side-label">YOUR SPACE</div>
        <button className={`side-link ${view === 'explore' ? 'active' : ''}`} onClick={() => setView('explore')}>◈ <span>Explore</span></button>
        <div className="side-link muted-link">⌕ <span>Research</span><em>soon</em></div>
        <div className="side-link muted-link">⌘ <span>Code Studio</span><em>soon</em></div>
        <div className="side-link muted-link">✳ <span>Image Creator</span><em>soon</em></div>
        <div className="side-label plan-label">MEMBERSHIP</div>
        <button className={`side-link ${view === 'plans' ? 'active' : ''}`} onClick={() => setView('plans')}>◇ <span>Plans & packs</span></button>
        <div className="sidebar-bottom"><div className="status-dot"/> <span>UNEXPLORED PREVIEW</span><small>v0.2.0</small></div>
      </aside>

      <section className="main-panel" id="top">
        <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{view === 'plans' ? 'Plans & packs' : 'Explore'}</b></div><div className="top-right"><span className="model-pill"><i/> AI workspace</span><div className="avatar">U</div></div></header>
        {view === 'plans' ? (
          <div className="plans-page">
            <div className="plans-heading"><div className="eyebrow"><span/> CHOOSE YOUR EXPERIENCE</div><h1>More room to<br/><span>explore.</span></h1><p>Start free. Upgrade when you need more power. Your curiosity should never hit a paywall just to begin.</p></div>
            <div className="plan-grid">{plans.map((plan, index) => <article className={`plan-card ${plan.style}`} key={plan.name}>
              {index === 1 && <div className="popular-tag">MOST POPULAR</div>}
              <div className="plan-label">{plan.label}</div><h2>{plan.name}</h2><div className="plan-price">{plan.price}<small>{plan.period}</small></div><p className="plan-description">{plan.description}</p>
              <ul>{plan.features.map(feature => <li key={feature}><span>✓</span>{feature}</li>)}</ul>
              <button className="plan-button" disabled>{plan.action}</button>
            </article>)}</div>
            <div className="plan-footnote"><span>✦</span><div><b>Transparent by design</b><p>Premium prices are proposed placeholders, not active offers. No payments or subscriptions are enabled yet. Final usage limits will depend on model-provider costs and capacity.</p></div></div>
          </div>
        ) : (
          <div className={`content ${messages.length ? 'chat-mode' : ''}`}>
            {messages.length === 0 ? <div className="welcome">
              <div className="orb-wrap"><div className="orb"><div className="orb-core"/></div><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/></div>
              <div className="eyebrow"><span/> A NEW WAY TO EXPLORE</div>
              <h1>Curiosity has<br/><span>no boundaries.</span></h1>
              <p className="intro">Ask boldly. Think deeply. Discover what lies beyond<br className="desktop-break"/> the obvious with Unexplored.</p>
              <div className="starter-grid">{starters.map((s) => <button className="starter" key={s.title} onClick={() => void send(s.prompt)}><span className="starter-icon">{s.icon}</span><span><b>{s.title}</b><small>{s.prompt}</small></span><strong>↗</strong></button>)}</div>
            </div> : <div className="conversation">{messages.map((m, i) => <div className={`message ${m.role}`} key={i}><div className="message-avatar">{m.role === 'user' ? 'Y' : 'U'}</div><div className="message-body"><div className="message-name">{m.role === 'user' ? 'You' : 'Unexplored'}</div><p>{m.content}</p></div></div>)}{busy && <div className="message assistant"><div className="message-avatar">U</div><div className="message-body"><div className="message-name">Unexplored</div><div className="typing"><i/><i/><i/></div></div></div>}{error && <div className="error">{error}</div>}</div>}
            <div className="composer-wrap"><form className="composer" onSubmit={submit}><textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(); } }} placeholder="Explore anything..." rows={1}/><div className="composer-bottom"><span>↵ Enter to explore · Shift + Enter for a new line</span><button type="submit" disabled={!input.trim() || busy} aria-label="Send message">↑</button></div></form><div className="disclaimer">Unexplored can make mistakes. Verify important information.</div></div>
          </div>
        )}
      </section>
    </main>
  );
}

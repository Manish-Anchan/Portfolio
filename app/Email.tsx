'use client';

import {useEffect, useRef, useState} from 'react';

const email = 'manishanchan789@gmail.com';

export default function Email() {
  const link = useRef<HTMLAnchorElement>(null);
  const reset = useRef<number | undefined>(undefined);
  const [message,setMessage] = useState('');
  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    window.clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(email);
      setMessage('Copied!');
    } catch {
      // Local files and some browsers restrict clipboard access.
      if (!link.current) return;
      const selection = window.getSelection();
      selection?.selectAllChildren(link.current);
      setMessage('Select and copy the address manually.');
    }
    reset.current = window.setTimeout(() => setMessage(''), 3500);
  }

  return <div className="email">
    <a ref={link} href={'mailto:'+email}>{email}</a>
    <button onClick={copy} aria-label="Copy email address" title="Copy email address">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"/>
        <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
      </svg>
    </button>
    <span role="status">{message}</span>
  </div>;
}

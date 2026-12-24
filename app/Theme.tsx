'use client';
import {useState,useEffect} from 'react';

export default function Theme(){
  const [light,setLight]=useState(false);
  useEffect(()=>{
    try {
      const saved=localStorage.getItem('portfolio-theme')==='light';
      document.documentElement.classList.toggle('light',saved);
      setLight(saved);
    } catch { /* Storage can be disabled for local files. */ }
  },[]);
  const label=light?'Switch to dark theme':'Switch to light theme';
  return <button className="theme" aria-label={label} title={label} onClick={()=>{
    document.documentElement.classList.toggle('light',!light);
    setLight(!light);
    try {localStorage.setItem('portfolio-theme', light?'dark':'light')} catch { /* Session only. */ }
  }}>
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {light ? <path d="M20 14A9 9 0 0 1 10 4a9 9 0 1 0 10 10Z"/> : <>
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </>}
    </svg>
  </button>
}

'use client';
import {useRef} from 'react';

export default function Resume(){
  const preview=useRef<HTMLDialogElement>(null);
  return <>
    <button className="resume" aria-haspopup="dialog" onClick={()=>preview.current?.showModal()}>View resume</button>
    <dialog className="resumeSheet" ref={preview} aria-label="Resume preview">
      <div>
        <a href="/Maneesh-Anchan-B.pdf" download="Maneesh-Anchan-B.pdf">Download PDF ↓</a>
        <button aria-label="Close resume" onClick={()=>preview.current?.close()}>Close ×</button>
      </div>
      <img loading="lazy" src="/resume-preview.png" alt="Maneesh Anchan B’s one-page resume. Download the PDF for selectable text."/>
    </dialog>
  </>;
}

'use client';
import {useEffect,useRef,useState} from 'react';
import {projects} from './projects';
import Benchmark from './Benchmark';
import Cover from './Cover';

const count=projects.length;
export default function Gallery(){
  const [active,setActive]=useState(0);
  const start=useRef<number|null>(null);
  const lastWheel=useRef(0);
  const p=projects[active];
  function choose(index:number){
    // Clear only a previous diagram anchor when manually browsing the carousel.
    if(projects.some(item=>'#'+item.id===location.hash)){
      try {history.replaceState(history.state,'','#work')} catch { /* Local preview */ }
    }
    setActive(index);
  }
  function step(by:number){choose((active+by+count)%count)}
  useEffect(()=>{
    function follow(){
      const index=projects.findIndex(item=>'#'+item.id===location.hash);
      if(index>=0)setActive(index);
    }
    follow();
    window.addEventListener('hashchange',follow);
    return ()=>window.removeEventListener('hashchange',follow);
  },[]);
  return <section id="work" aria-roledescription="carousel" aria-label="Selected work"
    onKeyDown={e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();step(e.key==='ArrowRight'?1:-1);
      }
    }}>
    {projects.map(item=><span className="workAnchor" key={item.id} id={item.id}/>)}
    <div className="sectionTitle"><h2>Selected work</h2>
      <div className="pager"><small>0{active+1} / 0{count}</small>
        <button aria-label="Previous project" onClick={()=>step(-1)}>←</button>
        <button aria-label="Next project" onClick={()=>step(1)}>→</button>
      </div>
    </div>
    <div className="stage" onPointerDown={e=>{
      if(e.button!==0 || !e.isPrimary)return;
      start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);
    }} onPointerCancel={()=>{start.current=null}} onPointerUp={e=>{
      if(start.current===null)return;
      const dx=e.clientX-start.current;
      start.current=null;
      if(Math.abs(dx)>32)step(dx<0?1:-1);
      else {
        const card=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>('[data-slide]');
        if(card)choose(Number(card.dataset.slide));
      }
    }} onWheel={e=>{
      if(Math.abs(e.deltaX)<=Math.max(16,Math.abs(e.deltaY))||e.ctrlKey)return;
      if(Date.now()-lastWheel.current>500)step(e.deltaX>0?1:-1);
      lastWheel.current=Date.now();
    }} aria-hidden="true">
      {projects.map((item,i)=><div key={item.id} className="print" data-slide={i}
        data-position={(i-active+count+1)%count-1}><Cover index={i}/></div>)}
    </div>
    <div role="group" aria-label="Choose project" className="projectTabs">
      {projects.map((item,i)=><button key={item.id} aria-pressed={i===active}
        onClick={()=>choose(i)}>{item.id==='novatech'?'NovaTech':item.name}</button>)}
    </div>
    <article key={p.id} className="workStory">
      <div className="workHeading" aria-live="polite" aria-atomic="true">
        <small>{p.type}</small><h3>{p.name}</h3>
      </div>
      <div className="story">
        <div><p className="lead">{p.description}</p>
          <ul className="stack">{p.tools.split(', ').map(tool=><li key={tool}>{tool}</li>)}</ul>
          <div className="actions">
            {p.demo && <a href={p.demo}>Live demo <span>↗</span></a>}
            <a href={'https://github.com/Manish-Anchan/'+p.repo}>GitHub <span>↗</span></a>
          </div>
        </div>
        <div><h4>{p.question}</h4><p>{p.detail}</p><p>{p.build}</p></div>
      </div>
      {p.id==='novatech' && <Benchmark/>}
    </article>
  </section>
}

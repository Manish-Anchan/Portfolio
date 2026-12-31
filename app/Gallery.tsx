'use client';
import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {projects} from './projects';
import Benchmark from './Benchmark';
import Cylinder from './Cylinder';

const count=projects.length;
export default function Gallery(){
  const [active,setActive]=useState(0);
  const p=projects[active];
  const position=useRef(0);
  const scrollTo=useRef<(value:number)=>void>(()=>{});
  function show(index:number){
    position.current=index;
    setActive(index);
  }
  const track=useRef<HTMLElement>(null);
  const [expanded,setExpanded]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  const previousTop=useRef<number|null>(null);
  const resume=useRef<number|null>(null);
  const anchors=()=>track.current!.querySelectorAll<HTMLElement>('.workAnchor');
  // Release the sticky scene without moving the reader's place on screen.
  useLayoutEffect(()=>{
    if(expanded && previousTop.current!==null){
      const delta=toggle.current!.getBoundingClientRect().top-previousTop.current;
      previousTop.current=null;
      window.scrollBy({top:delta,behavior:'instant'});
      toggle.current?.closest('.workHeading')?.scrollIntoView({
        block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
      });
    }else if(!expanded && resume.current!==null){
      anchors()[resume.current].scrollIntoView({block:'start',behavior:'instant'});
      resume.current=null;
    }
  },[expanded]);

  function toggleStory(){
    if(expanded){
      resume.current=active;
      toggle.current?.focus({preventScroll:true});
    }else{
      scrollTo.current(active);
      previousTop.current=toggle.current!.getBoundingClientRect().top;
    }
    setExpanded(!expanded);
  }
  function choose(index:number){
    // Clear only a previous diagram anchor when manually browsing the carousel.
    if(projects.some(item=>'#'+item.id===location.hash)){
      try {history.replaceState(history.state,'','#work')} catch { /* Local preview */ }
    }
    const stops=anchors();
    if(expanded){
      resume.current=index;
      setExpanded(false);
    }else if(stops[1].offsetTop>0){
      // Match the native hash targets without cycling through intermediate cards.
      stops[index].scrollIntoView({block:'start',behavior:'instant'});
    }
    scrollTo.current(index);
    show(index);
  }
  function step(by:number){choose((active+by+count)%count)}
  useEffect(()=>{
    const stops=anchors();
    let frame=0,timer=0;
    function sync(){
      frame=0;
      window.clearTimeout(timer);
      if(track.current?.dataset.expanded==='true')return;
      const stride=stops[1].offsetTop;
      if(!stride){
        const index=projects.findIndex(item=>'#'+item.id===location.hash);
        const value=index<0?position.current:index;
        scrollTo.current(value);
        if(value!==position.current)show(value);
        return;
      }
      const top=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const progress=Math.max(0,Math.min(count-1,(top-stops[0].getBoundingClientRect().top)/stride));
      const current=position.current;
      const next=Math.abs(progress-current)<.54?current:Math.round(progress);
      // Follow the gesture between stops. Settle the ring without moving the page.
      const fraction=progress-Math.floor(progress);
      const t=Math.min(1,Math.max(0,(fraction-.12)/.76));
      const pose=Math.floor(progress)+t*t*(3-2*t);
      scrollTo.current(pose);
      if(next!==current)show(next);
      if(pose!==next)timer=window.setTimeout(()=>{
        if(track.current?.dataset.expanded!=='true')scrollTo.current(position.current);
      },155);
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
    function follow(){
      const index=projects.findIndex(item=>'#'+item.id===location.hash);
      if(track.current?.dataset.expanded==='true' && (index>=0||location.hash==='#work')){
        resume.current=Math.max(0,index);
        show(resume.current);
        setExpanded(false);
      }else schedule();
    }
    sync();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    window.addEventListener('hashchange',follow);
    return ()=>{
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      window.removeEventListener('hashchange',follow);
    };
  },[]);
  return <section ref={track} id="work" data-expanded={expanded} aria-roledescription="carousel" aria-label="Selected work"
    onKeyDown={e=>{
      if((e.target as HTMLElement)?.closest('.caseStudy'))return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();step(e.key==='ArrowRight'?1:-1);
      }
    }}>
    {projects.map((item,i)=><span style={{top:`calc(var(--stride) * ${i})`}} className="workAnchor" key={item.id} id={item.id}/>)}
    <div className="projectScene">
    <div className="sectionTitle"><h2>Selected work</h2>
      <div className="pager"><small>0{active+1} / 0{count}</small>
        <button aria-label="Previous project" onClick={()=>step(-1)}>←</button>
        <button aria-label="Next project" onClick={()=>step(1)}>→</button>
      </div>
    </div>
    <Cylinder active={active} choose={choose} scrollTo={scrollTo}/>
    <article key={p.id} className="workStory">
      <div className="workHeading" aria-live="polite" aria-atomic="true">
        <div><small>{p.type}</small><h3>{p.name}</h3>
          {p.id==='novatech'?<div className="headlineResult">
            <strong>80% → 86.7%</strong> Hit Rate@1
            <span>90 synthetic queries · +122 ms average latency</span>
          </div>:<p className="headlineResult">{p.result}</p>}
        </div>
        <div>
          <p>{p.description}</p>
          <div className="actions">
            <button className="openStory" ref={toggle} aria-expanded={expanded} aria-controls="projectDetails" onClick={toggleStory}>
              {expanded?'Hide details −':p.id==='novatech'?'Details & benchmark +':'Project details +'}
            </button>
            {p.demo && <a href={p.demo}>Live demo <span>↗</span></a>}
            <a href={'https://github.com/Manish-Anchan/'+p.repo}>GitHub <span>↗</span></a>
          </div>
        </div>
      </div>
    </article>
    <div role="group" aria-label="Choose project" className="projectTabs">
      {projects.map((item,i)=><button key={item.id} aria-pressed={i===active}
        onClick={()=>choose(i)}><small>0{i+1}</small> {item.id==='novatech'?'NovaTech':item.name}</button>)}
    </div>
    </div>
    <div id="projectDetails" className="caseStudy" hidden={!expanded}>
      {expanded && <>
        <div className="story">
          <div><h4>Problem</h4><p>{p.problem}</p></div>
          <div><h4>Approach</h4><p>{p.approach}</p></div>
          <div><h4>Architecture</h4><p>{p.architecture}</p>
            <ul className="stack">{p.tools.split(', ').map(tool=><li key={tool}>{tool}</li>)}</ul>
          </div>
          <div><h4>Results</h4><p>{p.result}</p>
            <h4>Trade-offs</h4><p>{p.trade}</p>
          </div>
        </div>
        {p.id==='novatech' && <Benchmark/>}
      <button className="openStory" onClick={toggleStory}>Back to carousel ↑</button>
      </>}
    </div>
  </section>
}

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
    show(index);
  }
  function step(by:number){choose((active+by+count)%count)}
  useEffect(()=>{
    const stops=anchors();
    let frame=0,timer=0,lastSwitch=0;
    // Pace rapid trackpad input without cancelling native scrolling or hash jumps.
    let initial=true;
    function sync(){
      frame=0;
      if(track.current?.dataset.expanded==='true')return;
      window.clearTimeout(timer);
      const stride=stops[1].offsetTop;
      if(!stride){
        const index=projects.findIndex(item=>'#'+item.id===location.hash);
        if(index>=0)show(index);
        return;
      }
      const top=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      const progress=(top-stops[0].getBoundingClientRect().top)/stride;
      const next=Math.max(0,Math.min(count-1,Math.round(progress)));
      const current=position.current;
      const linked=location.hash==='#'+projects[next].id && Math.abs(progress-next)<.025;
      if(initial||linked||progress<-.25||progress>count-.75){
        initial=false;
        if(next!==current)show(next);
        return;
      }
      // Keep the selected card stable near the midpoint between two stops.
      if(current===next||Math.abs(progress-current)<.56)return;
      const wait=360-(performance.now()-lastSwitch);
      if(wait>0){
        timer=window.setTimeout(schedule,wait);
        return;
      }
      const adjacent=current+Math.sign(next-current);
      show(adjacent);
      lastSwitch=performance.now();
      if(next!==adjacent)timer=window.setTimeout(schedule,365);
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
    <Cylinder active={active} choose={choose}/>
    <div role="group" aria-label="Choose project" className="projectTabs">
      {projects.map((item,i)=><button key={item.id} aria-pressed={i===active}
        onClick={()=>choose(i)}>{item.id==='novatech'?'NovaTech':item.name}</button>)}
    </div>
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

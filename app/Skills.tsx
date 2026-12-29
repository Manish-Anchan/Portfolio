'use client';
import {useEffect,useRef,useState} from 'react';

const skills=[
  ['Languages','Python','SQL','C++','TypeScript'],
  ['AI engineering','LangGraph','LangChain','MCP','RAG'],
  ['Backend','FastAPI','PostgreSQL','WebSockets','REST'],
  ['Infrastructure','Docker','AWS EC2','Azure','Git'],
  ['Search & evaluation','Qdrant','FlashRank','RAGAS','Pydantic Logfire']
];
export default function Skills(){
  const rows=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const list=rows.current!;
    let frame=0;
    function update(){
      frame=0;
      const target=innerHeight*.54;
      let distance=Infinity;
      let next=0;
      Array.from(list.children).forEach((row,i)=>{
        const box=row.getBoundingClientRect();
        const diff=Math.abs(box.top+box.height/2-target);
        if(diff<distance){distance=diff;next=i}
      });
      setActive(next);
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    schedule();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    return ()=>{
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      cancelAnimationFrame(frame);
    };
  },[]);
  return <section id="skills" aria-labelledby="skills-title">
    <div className="skillHeading">
      <h2 id="skills-title">Technical skills</h2>
      <svg viewBox="0 0 400 275" aria-hidden="true" className="network">
        {[0,1,2,3].map(col=>[0,1,2,3,4].map(row=>
          <g key={col+'-'+row}>{[0,1,2,3,4].map(to=>
            <line key={to} x1={20+col*90} y1={28+row*53} x2={110+col*90} y2={28+to*53}
              className={row===active&&to===(active+col+1)%5?'lit':''}/>)}</g>))}
        {[0,1,2,3,4].map(col=>[0,1,2,3,4].map(row=>
          <circle key={col+'-'+row} cx={20+col*90} cy={28+row*53} r={col===active?8:5}
            className={col===active?'lit':''}/>))}
      </svg>
    </div>
    <div ref={rows} className="skillRows">
      {skills.map(([title,...tools],i)=><div key={title} data-active={i===active}>
        <h3><small>0{i+1}</small>{title}</h3>
        <ul>{tools.map(tool=><li key={tool}>{tool}</li>)}</ul>
      </div>)}
    </div>
  </section>
}

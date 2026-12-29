'use client';
import {useEffect,useRef,useState} from 'react';
import {SiPython,SiCplusplus,SiTypescript,SiLanggraph,SiLangchain,SiModelcontextprotocol,SiHuggingface,SiFastapi,SiPostgresql,SiMongodb,SiSqlalchemy,SiDocker,SiGit,SiQdrant,SiPydantic} from 'react-icons/si';
import {VscAzure} from 'react-icons/vsc';
import {FaAws} from 'react-icons/fa';
import {FiDatabase,FiBarChart2,FiLayers} from 'react-icons/fi';
import {createNetwork} from './network';

const groups=[
  {name:'Languages',tools:{Python:SiPython,SQL:FiDatabase,'C++':SiCplusplus,TypeScript:SiTypescript}},
  {name:'AI engineering',tools:{LangGraph:SiLanggraph,LangChain:SiLangchain,MCP:SiModelcontextprotocol,'Hugging Face':SiHuggingface}},
  {name:'Backend',tools:{FastAPI:SiFastapi,PostgreSQL:SiPostgresql,MongoDB:SiMongodb,SQLAlchemy:SiSqlalchemy}},
  {name:'Infrastructure',tools:{Docker:SiDocker,'AWS EC2':FaAws,Azure:VscAzure,Git:SiGit}},
  {name:'Search & evaluation',tools:{Qdrant:SiQdrant,FlashRank:FiLayers,RAGAS:FiBarChart2,'Pydantic Logfire':SiPydantic}}
];
export default function Skills(){
  const section=useRef<HTMLElement>(null);
  const graph=useRef<HTMLCanvasElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const root=section.current!,canvas=graph.current!;
    const reduced=matchMedia('(prefers-reduced-motion: reduce), (max-height: 540px)');
    const draw=createNetwork(canvas);
    let raf=0,last=0;
    function animate(time:number){
      raf=0;
      const rect=root.getBoundingClientRect(), panel=canvas.parentElement!.parentElement!;
      if(reduced.matches||rect.bottom<0||rect.top>innerHeight)return;
      const top=parseFloat(getComputedStyle(panel).top)||0;
      const progress=4*Math.min(1,Math.max(0,(top-rect.top)/Math.max(1,rect.height-panel.offsetHeight)));
      if(time-last>30){
        last=time;
        draw(progress,time*.00016+progress*1.4);
        setActive(Math.round(progress));
        root.style.setProperty('--progress',String(progress/4));
      }
      raf=requestAnimationFrame(animate);
    }
    function wake(){if(!raf)raf=requestAnimationFrame(animate)}
    const observer=new IntersectionObserver(wake);
    observer.observe(root);reduced.addEventListener('change',wake);wake();
    return ()=>{observer.disconnect();reduced.removeEventListener('change',wake);cancelAnimationFrame(raf)};
  },[]);
  function jump(i:number){
    const root=section.current!, panel=root.firstElementChild as HTMLElement;
    window.scrollBy({top:root.getBoundingClientRect().top-parseFloat(getComputedStyle(panel).top)
      +(root.offsetHeight-panel.offsetHeight)*i/4});
  }
  return <section id="skills" ref={section} aria-labelledby="skills-title">
    <div className="skillScene">
      <div className="skillTop"><h2 id="skills-title">Technical skills</h2><small>0{active+1} / 05</small></div>
      <div className="orbit">
        <canvas ref={graph} width="900" height="900" className="network" aria-hidden="true"/>
        {groups.map(({name,tools},i)=><div className="constellation" key={name} data-active={i===active}>
          <h3>{name}</h3>
          <ul>{Object.entries(tools).map(([title,Icon])=>
            <li key={title}><Icon aria-hidden="true"/>{title}</li>)}</ul>
        </div>)}
      </div>
      <div className="skillNav">{groups.map(({name},i)=>
        <button key={name} aria-pressed={i===active} onClick={()=>jump(i)}>{name}</button>)}</div>
    </div>
  </section>
}

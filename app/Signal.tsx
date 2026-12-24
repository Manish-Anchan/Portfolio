'use client';
import {useState} from 'react';

const icons = {
  input:'M4 4h16v12H9l-5 4z M8 9h8 M8 12h5',
  route:'M12 21V11M5 9V4h5 M5 4l7 7 7-7 M14 4h5v5',
  search:'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M14 15l6 6',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  chip:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  text:'M5 4h14v16H5z M8 9h8m-8 4h8m-8 4h5',
  sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
  code:'M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  history:'M3 5v6h6M3 11a9 9 0 1 1 2 7M12 7v5l3 2',
};
type NodeInfo = [string, keyof typeof icons, string];
type Diagram = {name:string; nodes:NodeInfo[]; loop?:boolean};
const diagrams: Diagram[] = [
  {name:'NovaTech', nodes:[
    ['Planner','route','LangGraph decides whether a question needs document search or a direct reply.'],
    ['Direct reply','input','For conversation or an unrelated question, the planner skips search and passes control to the responder.'],
    ['Search','search','Qdrant finds passages by meaning. FlashRank reorders them before the model sees them.'],
    ['Responder','chip','The model uses the thread history and any passages returned by search to compose a reply.'],
    ['Answer','text','Document answers cite sources so readers can check the original policy.']
  ]},
  {name:'Ensemble', nodes:[
    ['Manuscript','book','The parser breaks a PDF or EPUB into chapters and scenes.'],
    ['Cast sheet','text','The casting model maps characters to voices. Readers can edit those assignments.'],
    ['Scene text','book','Each scene supplies the prose and dialogue for the next part of the script.'],
    ['Director','chip','The director combines the cast and scene with prior context to assign speakers, pacing and pauses.'],
    ['Audio','sound','Kokoro voices each line. The browser receives audio and dialogue over WebSockets.']
  ]},
  {name:'GitPulse',loop:true,nodes:[
    ['Agent','chip','The agent chooses repository tools based on the question and what it has already found.'],
    ['Code tools','code','The agent can list files, search code, read text and find TODO comments through MCP.'],
    ['Git tools','history','Git history and diffs help the agent trace a change back to a commit.'],
    ['Tool results','text','Results return to the agent. It can investigate further within a step limit or finish with an answer.'],
    ['Answer','input','The interface shows the answer alongside the tool calls and results streamed by FastAPI.']
  ]}
];
const branches = ['M250 38V70Q250 79 241 79H130Q120 79 120 89V114',
  'M250 38V70Q250 79 259 79H370Q380 79 380 89V114',
  'M120 114V146Q120 156 130 156H240Q250 156 250 166V198',
  'M380 114V146Q380 156 370 156H260Q250 156 250 166V198'];
const straight='M250 198V278';
const feedback='M250 198H475Q486 198 486 187V49Q486 38 475 38H250';
const finish='M250 38H25Q14 38 14 49V267Q14 278 25 278H250';

export default function Signal(){
  const [project,setProject]=useState(0);
  const [selected,setSelected]=useState(0);
  const [hover,setHover]=useState<number|null>(null);
  const active=hover??selected;
  const diagram=diagrams[project];
  const wires=diagram.loop?[...branches,feedback,finish]:[...branches,straight];
  return <figure className="architecture" aria-label="Explore project architecture">
    <div className="switcher" role="group" aria-label="Project">
      {diagrams.map(({name},i)=><button key={name} aria-pressed={i===project}
        onClick={()=>{setProject(i);setSelected(0);setHover(null)}}>{name}</button>)}
    </div>
    <div className="map" key={project}>
      <svg viewBox="0 0 500 320" preserveAspectRatio="none" aria-hidden="true">
        {wires.map((d,i)=><g key={d}>
          <path d={d} className="wire"/>
          <path d={d} pathLength="100" className="pulse" style={{animationDelay: (i<2?0:i<4?0.85:1.7)+'s'}}/>
        </g>)}
      </svg>
      {diagram.nodes.map(([name,icon],i)=><button key={name} className={'node n'+i}
        aria-pressed={selected===i} data-highlight={active===i}
        onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(i)}} onPointerLeave={()=>setHover(null)}
        onClick={()=>setSelected(i)} onFocus={()=>setSelected(i)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]}/></svg>{name}
      </button>)}
    </div>
    <figcaption aria-live="polite"><strong>{diagram.nodes[active][0]}</strong>{diagram.nodes[active][2]}</figcaption>
    <a className="projectLink" href={'#'+diagram.name.toLowerCase()} onClick={(event)=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target=document.getElementById(diagram.name.toLowerCase());
      if(target instanceof HTMLDetailsElement){
        target.open=true;
        target.querySelector('summary')?.focus({preventScroll:true});
      }
    }}>View {diagram.name} project ↓</a>
  </figure>
}

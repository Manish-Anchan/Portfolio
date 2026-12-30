'use client';
import {useEffect,useRef} from 'react';
import ProjectPrint from './ProjectPrint';
import {projects} from './projects';

const count=projects.length;
const wrap=(value:number)=>(value%count+count)%count;
const offset=(value:number)=>wrap(value+count/2)-count/2;
export default function Cylinder({active,choose}:{active:number;choose:(index:number)=>void}){
  const stage=useRef<HTMLDivElement>(null);
  const target=useRef(active);
  const update=useRef(choose);
  const wake=useRef(()=>{});
  useEffect(()=>{
    update.current=choose;
    target.current+=offset(active-target.current);
    wake.current();
  },[active,choose]);
  useEffect(()=>{
    const root=stage.current!;
    const cards=Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let pos=target.current,frame=0,last=0,drag=false,start=0,origin=0;
    let speed=0,prevX=0,prevTime=0,wheelTime=0,span=1;

    function draw(time:number){
      frame=0;
      const delta=target.current-pos;
      if(!drag){
        const dt=last?Math.min(48,time-last):16;
        pos=reduced.matches||Math.abs(delta)<.002
          ? target.current : pos+delta*(1-Math.exp(-dt/108));
      }
      last=time;
      cards.forEach((card,i)=>{
        const distance=offset(i-pos);
        const depth=Math.abs(distance);
        // Match the original print layout while tracking partial swipes.
        card.style.opacity=String(Math.max(0,1-.34*depth-Math.max(0,depth-1)));
        card.style.transform=`translateX(${distance*90}%) scale(${1-depth*.16}) rotateY(${distance*35}deg)`;
      });
      if(!drag&&pos!==target.current)request();
      else last=0;
    }
    function request(){if(!frame)frame=requestAnimationFrame(draw)}
    wake.current=request;
    request();
    function down(e:PointerEvent){
      if(!e.isPrimary||e.button!==0)return;
      span=Math.max(1,root.clientWidth*.62);
      drag=true;origin=pos;start=prevX=e.clientX;prevTime=e.timeStamp;speed=0;root.setPointerCapture(e.pointerId);
    }
    function move(e:PointerEvent){
      if(!drag||!e.isPrimary)return;
      speed=(prevX-e.clientX)/Math.max(1,e.timeStamp-prevTime);
      prevX=e.clientX;prevTime=e.timeStamp;
      pos=origin+Math.max(-1,Math.min(1,(start-e.clientX)/span));request();
    }
    function select(value:number){
      target.current=value;update.current(wrap(value));request();
    }
    function up(e:PointerEvent){
      if(!drag||!e.isPrimary)return;
      drag=false;
      if(Math.abs(start-e.clientX)<6){
        const x=(e.clientX-root.getBoundingClientRect().left)/root.clientWidth;
        select(Math.round(pos)+(x<.18?-1:x>.82?1:0));
      }else{
        const glide=e.timeStamp-prevTime<90?Math.max(-.48,Math.min(.48,speed*.45)):0;
        const base=Math.round(origin);
        select(Math.max(base-1,Math.min(base+1,Math.round(pos+glide))));
      }
    }
    function cancel(){if(drag){drag=false;request()}}
    function wheel(e:WheelEvent){
      if(e.ctrlKey||Math.abs(e.deltaX)<=Math.max(8,Math.abs(e.deltaY)))return;
      if(Date.now()-wheelTime>350)select(target.current+Math.sign(e.deltaX));
      wheelTime=Date.now();
    }
    root.addEventListener('pointerdown',down);root.addEventListener('pointermove',move);
    root.addEventListener('pointerup',up);root.addEventListener('pointercancel',cancel);
    root.addEventListener('lostpointercapture',cancel);
    root.addEventListener('wheel',wheel,{passive:true});
    return ()=>{
      cancelAnimationFrame(frame);
      root.removeEventListener('pointerdown',down);root.removeEventListener('pointermove',move);
      root.removeEventListener('pointerup',up);root.removeEventListener('pointercancel',cancel);
      root.removeEventListener('lostpointercapture',cancel);
      root.removeEventListener('wheel',wheel);
    };
  },[]);
  return <div className="cylinder" ref={stage} aria-hidden="true">
    {projects.map((item,i)=><div key={item.id} data-slide={i} style={{opacity:i===0?1:0}}><ProjectPrint index={i}/></div>)}
  </div>
}

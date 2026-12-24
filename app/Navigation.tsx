'use client';
import {useEffect,useState} from 'react';
import Theme from './Theme';

const sections=['Work','Skills','About','Contact'];
export default function Navigation(){
  const [active,setActive]=useState('');
  useEffect(()=>{
    const nodes=sections.map(name=>document.getElementById(name.toLowerCase())!);
    function update(){
      const bottom=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
      const current=nodes.filter(n=>n.getBoundingClientRect().top<=window.innerHeight*.38).pop();
      const atAbout=location.hash==='#about' && current?.id==='about';
      setActive(bottom && !atAbout ? 'contact' : current?.id??'');
    }
    function followHash(){
      const project=document.getElementById(location.hash.slice(1));
      if(project instanceof HTMLDetailsElement && !project.open){
        project.open=true;
        project.scrollIntoView();
      }
      update();
    }
    followHash();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    window.addEventListener('hashchange',followHash);
    return ()=>{
      window.removeEventListener('scroll',update);
      window.removeEventListener('resize',update);
      window.removeEventListener('hashchange',followHash);
    };
  },[]);
  return <nav aria-label="Portfolio">{sections.map(name=>{
    const id=name.toLowerCase();
    return <a key={id} href={'#'+id} aria-current={active===id?'location':undefined}>{name}{id==='contact'?' ↓':''}</a>
  })}<Theme/></nav>;
}

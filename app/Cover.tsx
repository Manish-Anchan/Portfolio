import {memo} from 'react';

const names=['Ensemble','NovaTech','GitPulse','Email Agent'];
const screens=[
  ['Studio','Midnight Express','Chapter 01','Chapter 02','Chapter 03','Cast & voices'],
  ['KnowledgeHub','Company library','Engineering','Onboarding','Remote work','Benefits'],
  ['Repository','portfolio / main','app/','  Gallery.tsx','  Skills.tsx','  network.ts'],
  ['Inbox','Review queue','Unread','Needs review','Approved','Sent']
];
const rows=[
  ['NARRATOR','The clock struck midnight.'],
  ['MIRA','“You heard it too?”'],
  ['JON','“I thought it was the train.”']
];

export default memo(function Cover({index:i}:{index:number}){
  const accent='#ff683b';
  return <svg width="960" height="520" viewBox="0 0 960 520" xmlns="http://www.w3.org/2000/svg" fill="#f9f7f4"
    fontFamily="Arial, sans-serif" fontSize="21" aria-hidden="true">
    <rect width="960" height="520" rx="17" fill="#151515"/>
    <rect x="2" y="2" width="956" height="516" rx="17" fill="none" stroke="#626262" strokeWidth="3"/>
    <path d="M0 74H960M233 74V518" stroke="#484848" strokeWidth="2"/>
    <g fill={accent}>{[9,19,14,26,10].map((h,j)=><rect key={j} x={28+j*7} y={36-h/2} width="4" height={h} rx="2"/>)}</g>
    <text x="80" y="46" fontWeight="bold" fontSize="29">{names[i]}</text>
    <text x="920" y="44" fontFamily="monospace" fontSize="16" fill="#afaead" textAnchor="end">{screens[i][0].toUpperCase()}</text>
    <rect x="15" y={i===3?237:181} width="200" height="44" rx="7" fill="#39251e"/>
    {screens[i].slice(1).map((word,j)=><text x="29" y={133+(j?14:0)+j*56} key={word} fill={j===(i===3?2:1)?accent:j?'#afafaf':'white'} fontSize="19">{word}</text>)}
    {i===0 && <>
      <text x="280" y="130" fontSize="19" fill="#afafaf">Chapter 01   /   Scene 03</text>
      {rows.map(([speaker,line],j)=><g key={speaker}>
        <text x="280" y={182+j*68} fontSize="15" fill={j===1?accent:'#999'}>{speaker}</text>
        <text x="402" y={184+j*68} fontFamily="Georgia, serif" fontSize="29" fill={j===1?'white':'#acacac'}>{line}</text>
      </g>)}
      <circle cx="318" cy="417" r="31" fill={accent}/><path d="M310 405l19 12-19 12Z" fill="#151515"/>
      {Array.from({length:108},(_,k)=>{
        const h=6+61*Math.abs(Math.sin(.25*k)*Math.cos(.13*k)*Math.cos(2.7*k));
        return <rect key={k} x={374+k*5} y={417-h/2} width="3" height={h} fill={k<48?accent:'#646464'}/>
      })}
    </>}
    {i===1 && <>
      <rect x="425" y="111" width="478" height="58" rx="18" fill="#323232"/>
      <text x="450" y="148">Where can I find the API naming rules?</text>
      <text x="278" y="225" fontSize="17" fill={accent}>KNOWLEDGEHUB</text>
      <text x="278" y="267" fontSize="25">See the naming conventions section of the</text>
      <text x="278" y="301" fontSize="25">API standards guide.</text>
      <text x="278" y="354" fill={accent}>[1]   API standards   ↗</text>
      <rect x="270" y="408" width="645" height="64" rx="13" stroke="#666" fill="#202020"/>
      <text x="295" y="448" fill="#aaa">Ask about your documents…</text>
    </>}
    {i===2 && <>
      <text x="278" y="141" fontSize="28">How does the skills animation work?</text>
      <g fontFamily="monospace">
        {['git_log     main','search_code     createNetwork','read_file     app/network.ts'].map((s,j)=>
          <text key={s} x="283" y={216+j*52} fill={accent}>✓  {s}</text>)}
      </g>
      <path d="M278 362H900" stroke="#555"/>
      <text x="278" y="411">Scroll position controls a rotating network drawn</text>
      <text x="278" y="445">on a canvas in the skills section.</text>
    </>}
    {i===3 && <>
      <text x="278" y="142" fontSize="31">Review draft</text>
      <text x="278" y="197" fill="#aaa">Re: Export stopped halfway</text>
      <rect x="277" y="225" width="626" height="139" rx="10" fill="#252525"/>
      <text x="300" y="267">Hi Sam,</text>
      <text x="300" y="307">Could you share the last completed chapter</text>
      <text x="300" y="337">and the export format you selected?</text>
      <rect x="278" y="401" width="256" height="53" fill={accent} rx="9"/>
      <text x="307" y="435" fill="#111">Approve &amp; save draft</text>
      <text x="590" y="435">Discard</text>
    </>}
  </svg>
});

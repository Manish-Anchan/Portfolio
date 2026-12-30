import {memo} from 'react';
import {projects} from './projects';

const colors=['#ff6029','#c5bbff','#c1e8ba','#b5daff'];
const names=['Ensemble','NovaTech','GitPulse','Email Agent'];
const series=Array.from({length:42},(_,i)=>i);

// Four vector prints, each drawn from the subject of the project.
export default memo(function ProjectPrint({index:position}:{index:number}){
  const index=projects[position].art;
  const paper=colors[index];
  const ink='#161616';
  return <svg viewBox="0 0 720 404" aria-hidden="true" fill={ink}>
    <rect width="720" height="404" fill={paper}/>
    <g fontFamily="Geist Mono, monospace" fontSize="15" letterSpacing="1">
      <text x="32" y="40">MA / 0{position+1}</text>
      <text x="688" y="40" textAnchor="end">{projects[position].type.toUpperCase()}</text>
    </g>
    <text x="28" y="125" fontSize="82" fontWeight="600" letterSpacing="-5">{names[index]}</text>
    {index===0 && <g stroke={ink} strokeWidth="2.4" fill="none">
      {series.map(i=><path key={i} d={`M-10 ${216+2*i} C110 ${205+7*i} 130 ${64+7*i} 238 ${255+3*i} S390 ${470-8*i} 465 ${259-2*i} S575 ${120+10*i} 730 ${302-i*3}`}/>)}
    </g>}
    {index===1 && <g stroke={ink} strokeWidth="2.8">
      {series.slice(0,18).map(i=><path key={i} fill={i===12?ink:paper}
        transform={`translate(${34+i*24},${230-i*4})`}
        d="M0 30L124 0 240 96 116 126Z M40 35l70-17m-57 28 70-17m-57 28 48-12"/>)}
      <circle cx="469" cy="261" r="62" fill={paper} fillOpacity=".72" strokeWidth="12"/>
      <path d="M512 304l60 60" strokeWidth="16"/>
    </g>}
    {index===2 && <g stroke={ink} strokeWidth="9" fill="none">
      <path d="M0 327H720M102 327C189 327 148 197 236 197H481C576 197 509 327 615 327M284 327C354 327 340 259 392 259H720"/>
      {[[102,327],[284,327],[615,327],[236,197],[392,259],[481,197],[660,259]].map(([x,y],i)=>
        <circle key={i} cx={x} cy={y} r="18" fill={i%2?ink:paper}/>)}
    </g>}
    {index===3 && <g stroke={ink} strokeWidth="4" fill={paper}>
      {series.slice(0,10).map(i=><g key={i} transform={`translate(${42+i*48} ${214-5*i}) rotate(${i*2-12} 100 65)`}>
        <rect width="200" height="130" rx="7" fill={i===8?ink:paper}/>
        <path d="M1 5l99 74 99-74M3 126l74-65m120 65-74-65"/>
      </g>)}
    </g>}
  </svg>
});

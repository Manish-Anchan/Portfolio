'use client';
import {useState} from 'react';

// Rounded for display from NovaTech's retrieval_benchmark_results.json.
const metrics = [
  {name:'Hit Rate@1', values:[80,86.7], detail:'The target ranked first for 78 queries, up from 72.'},
  {name:'Hit Rate@3', values:[97.8,98.9], detail:'The target appeared in the top three for 89 queries, up from 88.'},
  {name:'Hit Rate@5', values:[97.8,100], detail:'The target appeared in the top five for all 90 queries, up from 88.'},
  {name:'MRR', values:[0.884,0.925], detail:'Mean reciprocal rank rewards a higher position for the first relevant result.'}
];

export default function Benchmark(){
  const [index,setIndex]=useState(0);
  const metric=metrics[index];
  const mrr=metric.name==='MRR';
  return <section className="benchmark" aria-label="NovaTech retrieval benchmark">
    <div className="benchHead">
      <h4>Retrieval performance</h4>
      <small>90 synthetic queries · 15 documents</small>
    </div>
    <div className="benchStats">
      <div><strong>80% → 86.7%</strong>Hit Rate@1</div>
      <div><strong>+122 ms</strong>Added retrieval time</div>
      <div><strong>90</strong>Synthetic queries</div>
    </div>
    <div className="metrics" role="group" aria-label="Select retrieval metric">
      {metrics.map((m,i)=><button key={m.name} aria-pressed={index===i}
        onClick={()=>setIndex(i)}>{m.name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      {metric.values.map((value,i)=><div key={i} className="result">
        <span>{i?'With FlashRank':'Vector search'}</span>
        <div aria-hidden="true"><i style={{width:(mrr?value*100:value)+'%'}}/></div>
        <b>{mrr?value.toFixed(3):value.toFixed(1)+'%'}</b>
      </div>)}
      <p>{metric.detail}</p>
    </div>
    <p className="cost">Reranking added 122 ms on average, bringing retrieval time to 1,088 ms.</p>
  </section>;
}

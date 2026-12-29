const links=[
  ['GitHub','https://github.com/Manish-Anchan','M8 21v-3c-4 1-4-2-6-2m14 5v-3.5c0-1-.3-1.6-1-2 3-.4 6-1.5 6-6 0-1.3-.5-2.5-1.5-3.5.4-1 .4-2.3 0-3.5-1.8 0-3 .8-4.1 1.5a13 13 0 0 0-6.8 0C7.5 3.3 6.3 2.5 4.5 2.5c-.4 1.2-.4 2.5 0 3.5C3.5 7 3 8.2 3 9.5c0 4.5 3 5.6 6 6-.7.4-1 1-1 2'],
  ['LinkedIn','https://www.linkedin.com/in/maneesh-anchan-b-9a8b35265/','M3 9h3v12H3zM3 4a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10 9h3v2c1-3 8-4 8 3v7h-3v-6c0-4-5-4-5 0v6h-3z'],
  ['Email','mailto:manishanchan789@gmail.com','M2 5h20v14H2zM2 6l10 8L22 6'],
  ['Resume','/Maneesh-Anchan-B.pdf','M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5']
];
export default function Social(){
  return <div className="social">{links.map(([name,url,d])=><a key={name} href={url}
    download={name==='Resume'?'Maneesh-Anchan-B.pdf':undefined}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d}/></svg>{name}
    <span aria-hidden="true">{name==='Resume'?'↓':'↗'}</span>
  </a>)}</div>
}

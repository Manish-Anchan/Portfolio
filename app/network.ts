const {sin, cos, PI} = Math;
const count=216;
type Point=[number,number,number];

// The same vertices rearrange into a sphere, a helix, layers, a cube and a torus.
function vertex(shape:number,i:number):Point {
  const t=i/count, a=t*2*PI, y=2*t-1;
  const r=Math.sqrt(1-y*y), phi=i*2.39996323;
  const u=(i%18)*PI/9, v=Math.floor(i/18)*PI/6;
  switch(shape){
    case 0:return [r*cos(phi),y,r*sin(phi)];
    case 1:return [.69*cos(a*3+(i%2)*PI),y,.69*sin(a*3+(i%2)*PI)];
    case 2:return [(Math.floor(i/54)-1.5)*.51, (i%9-4)*.2,(Math.floor(i/9)%6-2.5)*.24];
    case 3:return [(i%6-2.5)*.29,(Math.floor(i/6)%6-2.5)*.29,(Math.floor(i/36)-2.5)*.29];
    default:return [(.75+.33*cos(v))*cos(u),.33*sin(v),(.75+.33*cos(v))*sin(u)];
  }
}
export function createNetwork(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')!;
  const shapes=Array.from({length:5},(_,s)=>Array.from({length:count},(_,i)=>vertex(s,i)));
  const edges=shapes.map(points=>points.flatMap(([x,y,z],i)=>
    points.map(([a,b,c],j)=>({j,d:(x-a)**2+(y-b)**2+(z-c)**2}))
      .sort((a,b)=>a.d-b.d).slice(1,7).filter(({j})=>j>i).map(({j})=>[i,j])));
  return (progress:number,angle:number)=>{
    const s=Math.floor(progress),next=Math.min(4,s+1);
    const mix=(1-cos(PI*(progress-s)))/2;
    const w=canvas.width, tilt=.38+.35*sin(progress*2);
    ctx.clearRect(0,0,w,w);
    const points=shapes[s].map((p,i)=>{
      const [x,y,z]=p.map((n,k)=>n+(shapes[next][i][k]-n)*mix);
      const X=x*cos(angle)-z*sin(angle), Z=x*sin(angle)+z*cos(angle);
      const Y=y*cos(tilt)-Z*sin(tilt), depth=y*sin(tilt)+Z*cos(tilt);
      const scale=.35/(1-depth*.22);
      return [(X*scale+.5)*w,(Y*scale+.5)*w,depth];
    });
    const light=document.documentElement.classList.contains('light');
    ctx.lineWidth=w*.0016;
    ctx.strokeStyle=light?'#ab3009':'#ff662b';
    for(const [i,j] of edges[Math.round(progress)]){
      const [x,y,z]=points[i], [a,b,c]=points[j];
      ctx.globalAlpha=(.32+.115*(z+c))*(1-.7*sin(mix*PI));
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
    }
    points.forEach(([x,y,z],i)=>{
      ctx.fillStyle=i%9===0?(light?'#191919':'#fff4dc'):'#ff5722';
      ctx.globalAlpha=Math.min(1,.68+.3*z);
      ctx.beginPath();ctx.arc(x,y,w*(.004+z*.0017),0,2*PI);ctx.fill();
    });
  };
}

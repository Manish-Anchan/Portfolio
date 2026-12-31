// One curved mesh shared by every cover. Each SVG is rasterized once.
const vertex = `
attribute vec2 uv;
uniform float angle;
uniform float arc;
varying vec2 tex;
varying float shade;
void main(){
  tex=uv;
  float a=angle+(uv.x-.5)*arc;
  float z=cos(a);
  vec2 p=vec2(sin(a),(.5-uv.y)*.86-.045*z);
  p=mat2(.996,.09,-.09,.996)*p;
  float w=1.0-.14*z;
  gl_Position=vec4(p*vec2(.94,1.49),-.5*z,w);
  shade=.80+.20*z;
}`;
const fragment = `
precision mediump float;
uniform sampler2D cover;
varying vec2 tex;
varying float shade;
void main(){
  vec2 q=abs(tex-.5)*vec2(1.78,1.)-vec2(.866,.476);
  if(length(max(q,0.))>.024)discard;
  gl_FragColor=vec4(texture2D(cover,tex).rgb*shade,1.);
}`;

export function createRing(canvas:HTMLCanvasElement, sources:SVGSVGElement[], ready:()=>void){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true});
  if(!gl)return;
  const program=gl.createProgram();
  if(!program)return;
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type);
    if(!shader){gl.deleteProgram(program);return}
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return}
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const points=[];
  for(let i=0;i<=64;i++)points.push(i/64,0,i/64,1);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
  const uv=gl.getAttribLocation(program,'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
  const angle=gl.getUniformLocation(program,'angle');
  const pitch=2*Math.PI/sources.length;
  gl.uniform1f(gl.getUniformLocation(program,'arc'),pitch*.92);
  const textures:WebGLTexture[]=[];
  let loaded=0;
  const images=sources.map((source,i)=>{
    const svg=source.cloneNode(true) as SVGSVGElement;
    svg.setAttribute('width','1440');
    svg.setAttribute('height','808');
    svg.setAttribute('font-family','Arial, sans-serif');
    const image=new Image();
    image.onload=()=>{
      const texture=gl.createTexture();
      if(!texture)return;
      textures[i]=texture;
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      if(gl.getError()===gl.NO_ERROR && ++loaded===sources.length)ready();
    };
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    return image;
  });
  return {
    draw(position:number){
      if(loaded!==sources.length||gl.isContextLost())return false;
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      textures.forEach((texture,i)=>{
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.uniform1f(angle,(i-position)*pitch);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,points.length/2);
      });
      return true;
    },
    dispose(){
      images.forEach(image=>image.onload=null);
      textures.forEach(texture=>gl.deleteTexture(texture));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    }
  };
}

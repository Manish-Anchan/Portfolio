import Email from './Email';
import Reveal from './Reveal';
import Navigation from './Navigation';
import Benchmark from './Benchmark';
import Signal from './Signal';
import {projects} from './projects';

const github = 'https://github.com/Manish-Anchan';
const linkedin = 'https://www.linkedin.com/in/maneesh-anchan-b-9a8b35265/';
function Arrow(){return <span aria-hidden="true">↗</span>}

export default function Home(){
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><a href="#main" className="brand" aria-label="Maneesh Anchan B, home"><i/>MA<span>.</span></a>
      <Navigation/>
    </header>
    <main id="main">
      <section className="hero" aria-label="Introduction">
        <div><div className="label"><b/>AI engineer · Mangaluru, India</div>
          <h1>Maneesh<br/>Anchan B<span>.</span></h1>
          <p>I focus on applied AI, building agents that use tools, retrieve information and carry out multi-step tasks.</p>
          <div className="actions"><a className="primary" href="#work">Selected work ↓</a><a className="resume" href="/Maneesh-Anchan-B.pdf" download="Maneesh-Anchan-B.pdf">Resume <span aria-hidden="true">↓</span></a><a href={github}>GitHub <Arrow/></a></div>
        </div>
        <Signal/>
      </section>
      <section id="work">
        <div className="sectionTitle"><h2>Selected work</h2><small>04 projects</small></div>
        {projects.map((p,i)=><details key={p.repo} name="work" id={p.id} open={i===0}>
          <summary><small>0{i+1}</small><div><h3>{p.name}</h3><p>{p.line}</p></div><small>{p.type}</small><i/></summary>
          <div className="story">
            <div><p className="lead">{p.description}</p>
              <ul className="stack">{p.tools.split(', ').map(tool=><li key={tool}>{tool}</li>)}</ul>
              <div className="actions">{p.demo && <a href={p.demo}>Live demo <Arrow/></a>}<a href={github+'/'+p.repo}>GitHub <Arrow/></a></div>
            </div>
            <div><h4>{p.question}</h4><p>{p.detail}</p><p>{p.build}</p></div>
          </div>
          {p.id==='novatech' && <Benchmark/>}
        </details>)}
      </section>
      <section id="skills" className="split">
        <h2>Technical skills</h2>
        <dl>
          <div><dt>Languages</dt><dd>Python, SQL, C++, TypeScript</dd></div>
          <div><dt>AI engineering</dt><dd>LangGraph, LangChain, MCP, RAG</dd></div>
          <div><dt>Backend</dt><dd>FastAPI, PostgreSQL, WebSockets, REST</dd></div>
          <div><dt>Infrastructure</dt><dd>Docker, AWS EC2, Azure, Git</dd></div>
          <div><dt>Search &amp; evaluation</dt><dd>Qdrant, FlashRank, RAGAS, Pydantic Logfire</dd></div>
        </dl>
      </section>
      <section id="about" className="split">
        <h2>About me</h2>
        <div>
          <p className="lead">I’m Maneesh, an AI &amp; ML graduate from Mangaluru. I’m drawn to both applied AI and backend engineering.</p>
        <p>I enjoy figuring out what a task needs from an AI agent, which steps are better handled by ordinary code, and where a person should have the final say.</p>
        <p>I work mostly in Python with FastAPI, LangGraph and PostgreSQL. I use React and TypeScript to build the interfaces.</p>
          <div className="degree">
            <strong>B.E. in Artificial Intelligence &amp; Machine Learning</strong>
            Vivekananda College of Engineering and Technology, Puttur<br/>
            Class of 2026 · CGPA 8.68/10
            <a href="https://learn.microsoft.com/api/credentials/share/en-in/ManeeshAnchanB-2685/79533AA7419A72F?sharingId=11C6A410D1D56DD8">GitHub Foundations <Arrow/></a>
          </div>
        </div>
      </section>
      <section id="contact" className="split">
        <div><h2>Get in touch</h2><div className="label availability"><b/>Open to work</div></div>
        <div>
          <p className="lead">I’m looking for my first role in applied AI or Python backend development. If you’re hiring or curious about a project, I’d love to hear from you.</p>
          <Email/>
          <div className="actions"><a href={linkedin}>LinkedIn <Arrow/></a><a href={github}>GitHub <Arrow/></a></div>
        </div>
      </section>
      <Reveal/>
    </main>
    <footer><small>© 2026 Maneesh Anchan B</small><a href="#main">Back to top ↑</a></footer>
  </>;
}

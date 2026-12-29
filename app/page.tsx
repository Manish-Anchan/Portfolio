import Email from './Email';
import Reveal from './Reveal';
import Navigation from './Navigation';
import Gallery from './Gallery';
import Skills from './Skills';
import Social from './Social';
import Signal from './Signal';


const github = 'https://github.com/Manish-Anchan';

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
          <h1><span className="nameLine">Maneesh</span> <span className="nameLine">Anchan B<span>.</span></span></h1>
          <p>I focus on applied AI, building agents that use tools, retrieve information and carry out multi-step tasks.</p>
          <div className="actions"><a className="primary" href="#work">Selected work ↓</a><a className="resume" href="/Maneesh-Anchan-B.pdf" download="Maneesh-Anchan-B.pdf">Resume <span aria-hidden="true">↓</span></a><a href={github}>GitHub <Arrow/></a></div>
        </div>
        <Signal/>
      </section>
      <svg className="ribbon" viewBox="0 0 1320 110" aria-hidden="true">
        <path id="ribbonCurve" d="M-25 66 C360 -32 920 156 1345 48" fill="none" stroke="var(--accent)" strokeWidth="42"/>
        <text dy="6"><textPath href="#ribbonCurve" startOffset="50%" textAnchor="middle">APPLIED AI  ✳  SPEECH SYNTHESIS  ✳  RETRIEVAL  ✳  DEVELOPER TOOLS  ✳  PYTHON  ✳  AUTOMATION  ✳  BACKEND ENGINEERING</textPath></text>
      </svg>
      <Gallery/>
      <Skills/>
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
          <Social/>
        </div>
      </section>
      <Reveal/>
    </main>
    <footer><small>© 2026 Maneesh Anchan B</small><a href="#main">Back to top ↑</a></footer>
  </>;
}

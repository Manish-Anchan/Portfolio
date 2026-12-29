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
      <Gallery/>
      <Skills/>
      <section id="about" className="split">
        <h2>About me<span>.</span></h2>
        <div className="bio">
          <p className="lead">I’m Maneesh, an AI &amp; ML graduate from Mangaluru. I like figuring out what happens between someone asking a question and getting an answer they can trust.</p>
          <p>When I’m building an AI agent, I start by deciding what it should be allowed to do on its own. I’m just as interested in where it should stop and ask for a person’s input.</p>
          <p>Most of my work is in Python with FastAPI, LangGraph and PostgreSQL. I use React and TypeScript for the parts people interact with.</p>
        </div>
        <div className="credentials">
          <div className="degree">
            <small>Education · 2026</small>
            <strong>B.E. in Artificial Intelligence &amp; Machine Learning</strong>
            Vivekananda College of Engineering and Technology, Puttur · CGPA 8.68/10
          </div>
          <div className="degree">
            <small>Certification · 2026</small>
            <a href="https://learn.microsoft.com/api/credentials/share/en-in/ManeeshAnchanB-2685/79533AA7419A72F?sharingId=11C6A410D1D56DD8">GitHub Foundations <Arrow/></a>
            Verify credential
          </div>
        </div>
      </section>
      <section id="contact" className="split">
        <div className="label availability"><b/>Open to work</div>
        <h2>Let’s build something<span>.</span></h2>
        <p className="lead">I’m looking for my first role in applied AI or Python backend development. If you’re hiring or have a question about my work, I’d love to hear from you.</p>
        <Email/>
        <Social/>
      </section>
      <Reveal/>
    </main>
    <footer><small>© 2026 Maneesh Anchan B</small><a href="#main">Back to top ↑</a></footer>
  </>;
}

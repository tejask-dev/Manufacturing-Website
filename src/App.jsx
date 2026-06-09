import {
  ArrowUpRight,
  BadgeCheck,
  Bolt,
  BookOpenCheck,
  Brain,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  DraftingCompass,
  Flame,
  Gauge,
  Hammer,
  HardHat,
  Layers3,
  Lightbulb,
  Medal,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';

const image = (name) => `/portfolio-images/${name}`;

const navItems = [
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Final Project', '#final-project'],
  ['Trades Research', '#trades'],
  ['Reflection', '#reflection'],
];

const skills = [
  {
    icon: DraftingCompass,
    title: 'CNC Setup',
    text: 'Prepared material, checked tool paths, flattened stock, and followed the setup process before cutting.',
  },
  {
    icon: Gauge,
    title: 'Milling',
    text: 'Built accuracy through machine setup, careful passes, measurement checks, and surface finishing.',
  },
  {
    icon: Flame,
    title: 'Welding',
    text: 'Practiced consistent beads, joint preparation, tack welds, heat control, and safe shop habits.',
  },
  {
    icon: Sparkles,
    title: 'Laser Engraving',
    text: 'Used design files and machine settings to create clean engraved work on smaller finished pieces.',
  },
  {
    icon: Ruler,
    title: 'Measurement',
    text: 'Improved precision with fractions, decimals, layout lines, squareness, and checking parts before assembly.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Teamwork',
    text: 'Worked with classmates, used PPE, respected machine procedures, and asked for checks when accuracy mattered.',
  },
];

const projects = [
  {
    title: 'CNC Project Beginner',
    tag: 'Design to cut',
    image: image('cnc-heart-finished.jpg'),
    text: 'This project connected digital design with real machining. I learned how setup, stock preparation, and patience affect the final piece.',
  },
  {
    title: 'Jaguar Engraving',
    tag: 'CNC engraving',
    image: image('jaguar-engraving.jpg'),
    text: 'The engraving showed how small tool movements can create detailed artwork when the file and machine settings are controlled carefully.',
  },
  {
    title: 'Laser Keychain',
    tag: 'Laser work',
    image: image('laser-keychain.jpg'),
    text: 'A small finished item that pushed me to think about clean presentation, alignment, and how a design looks on a real material.',
  },
  {
    title: 'Milling Work',
    tag: 'Precision process',
    image: image('milling-finished.jpg'),
    text: 'Milling helped me slow down and focus on measurements, machine control, and producing a clean surface instead of rushing.',
  },
  {
    title: 'Weld Practice',
    tag: 'Skill building',
    image: image('weld-practice-3.jpg'),
    text: 'The practice pieces show progress with bead consistency, joint positioning, and understanding how metal reacts to heat.',
  },
  {
    title: 'Welding Bench',
    tag: 'Final showcase',
    image: image('welding-bench-action.jpg'),
    text: 'The bench work brought together setup, welding, teamwork, inspection, and a more complete manufacturing workflow.',
  },
];

const processSteps = [
  {
    title: 'Plan',
    text: 'Read the goal, reviewed the material, and understood what had to be accurate before touching the machines.',
  },
  {
    title: 'Prepare',
    text: 'Set up stock, clamped parts, checked alignment, selected tools, and made sure the workspace was safe.',
  },
  {
    title: 'Make',
    text: 'Cut, welded, milled, or engraved while paying attention to speed, heat, tool position, and finish quality.',
  },
  {
    title: 'Improve',
    text: 'Compared the result to the plan, noticed mistakes, and used feedback to make the next attempt cleaner.',
  },
];

const tradeFacts = [
  {
    icon: HardHat,
    title: 'Career Pathways',
    text: 'Manufacturing connects to welding, machining, CNC operation, millwright work, fabrication, engineering technology, and apprenticeship pathways.',
  },
  {
    icon: ClipboardCheck,
    title: 'Workplace Expectations',
    text: 'Employers value people who arrive prepared, measure carefully, communicate clearly, follow safety rules, and take pride in the finished part.',
  },
  {
    icon: Brain,
    title: 'Problem Solving',
    text: 'The trade is not just physical work. It requires planning, reading drawings, checking tolerances, troubleshooting, and making smart adjustments.',
  },
  {
    icon: Wrench,
    title: 'Tools & Technology',
    text: 'Modern shops combine hand skills with digital tools, CNC machines, software, welding equipment, and inspection tools.',
  },
];

const galleryImages = [
  ['CNC setup', 'cnc-setup.jpg'],
  ['Flattened CNC block', 'cnc-flattened-block.jpg'],
  ['Heart design', 'heart-design.jpg'],
  ['Heart setup', 'heart-setup.jpg'],
  ['Heart being cut', 'heart-cutting.jpg'],
  ['Milling teamwork', 'milling-team.jpg'],
  ['Weld practice 1', 'weld-practice-1.jpg'],
  ['Weld practice 2', 'weld-practice-2.jpg'],
  ['Weld practice 4', 'weld-practice-4.jpg'],
  ['Welding bench detail', 'welding-bench-detail.jpg'],
  ['Bench progress', 'welding-bench-progress.jpg'],
  ['TV project', 'tv-project.jpg'],
];

function App() {
  return (
    <main>
      <header className="site-header" aria-label="Portfolio navigation">
        <a className="brand" href="#top" aria-label="Back to top">
          <span>TK</span>
          <strong>Manufacturing ePortfolio</strong>
        </a>
        <nav>
          {navItems.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-image-wrap">
          <img
            src={image('welding-bench-action.jpg')}
            alt="Welding work on a manufacturing bench project"
            className="hero-image"
          />
          <div className="hero-scrim" />
        </div>
        <div className="hero-content">
          <p className="eyebrow">TMJ Culminating Project · 2025-26</p>
          <h1>Tejas Kaushik Manufacturing ePortfolio</h1>
          <p className="hero-copy">
            A semester of shop work, design decisions, machine setup, welding practice, CNC projects,
            and reflection on skilled trades as a real career pathway.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button primary">
              View projects <ChevronRight size={18} />
            </a>
            <a href="#trades" className="button secondary">
              Skilled trades research <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-stats" aria-label="Portfolio highlights">
          <div>
            <strong>7</strong>
            <span>Shop skill areas</span>
          </div>
          <div>
            <strong>20+</strong>
            <span>Evidence photos</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Final showcase</span>
          </div>
        </div>
      </section>

      <section className="section intro-section" aria-labelledby="intro-title">
        <div className="section-heading">
          <p className="eyebrow">Portfolio Purpose</p>
          <h2 id="intro-title">What this website shows</h2>
        </div>
        <div className="intro-grid">
          <p>
            This ePortfolio collects my best manufacturing work from the semester and explains the
            skills behind each piece. It is built to be presented as a website, so each section works
            like a slide while still feeling like one complete portfolio.
          </p>
          <p>
            The strongest evidence is the process: measuring, setting up, learning from mistakes,
            working with classmates, and improving the quality of the final product through repeated
            practice.
          </p>
        </div>
      </section>

      <section className="section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="eyebrow">Skills Built</p>
          <h2 id="skills-title">From shop safety to finished parts</h2>
        </div>
        <div className="skill-grid">
          {skills.map(({ icon: Icon, title, text }) => (
            <article className="skill-card" key={title}>
              <Icon size={28} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-band" id="final-project" aria-labelledby="final-title">
        <div className="feature-copy">
          <p className="eyebrow">Featured Final Project</p>
          <h2 id="final-title">Welding bench + CNC work as the semester showcase</h2>
          <p>
            My final showcase combines the most complete evidence from the course: welding bench
            progress, CNC setup, and finished design work. It shows that manufacturing is not one
            isolated skill. A strong result depends on planning, safe setup, machine control,
            measurements, teamwork, and checking the work as it develops.
          </p>
          <div className="feature-list">
            <span>
              <BadgeCheck size={18} /> Real process photos
            </span>
            <span>
              <Layers3 size={18} /> Multi-step fabrication
            </span>
            <span>
              <Users size={18} /> Collaboration and feedback
            </span>
          </div>
        </div>
        <div className="feature-images">
          <img src={image('welding-bench-progress.jpg')} alt="Bench welding progress" />
          <img src={image('cnc-machine-overview.jpg')} alt="CNC machine setup overview" />
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading wide">
          <div>
            <p className="eyebrow">Project Gallery</p>
            <h2 id="projects-title">Evidence of learning through making</h2>
          </div>
          <p>
            Each project taught a different part of the manufacturing process, from design and setup
            to machine operation, finishing, and reflection.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt={`${project.title} evidence`} />
              <div>
                <span>{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" aria-labelledby="process-title">
        <div className="section-heading">
          <p className="eyebrow">Manufacturing Process</p>
          <h2 id="process-title">How I learned to approach work</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article key={step.title} className="process-card">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section proof-strip" aria-label="Additional project evidence">
        {galleryImages.map(([label, file]) => (
          <figure key={file}>
            <img src={image(file)} alt={label} loading="lazy" />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </section>

      <section className="section trades-section" id="trades" aria-labelledby="trades-title">
        <div className="section-heading">
          <p className="eyebrow">Skilled Trades Research</p>
          <h2 id="trades-title">Manufacturing is technical, practical, and future-facing</h2>
        </div>
        <div className="trade-grid">
          {tradeFacts.map(({ icon: Icon, title, text }) => (
            <article className="trade-card" key={title}>
              <Icon size={27} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="research-callout">
          <BookOpenCheck size={30} aria-hidden="true" />
          <p>
            A skilled trades career rewards people who can combine hands-on ability with problem
            solving. This course helped me understand that trades are not a backup plan. They are
            skilled, respected, technology-connected careers that build real things people use.
          </p>
        </div>
      </section>

      <section className="reflection" id="reflection" aria-labelledby="reflection-title">
        <div>
          <p className="eyebrow">Final Reflection</p>
          <h2 id="reflection-title">What changed over the semester</h2>
        </div>
        <div className="reflection-grid">
          <article>
            <CircleDot size={24} />
            <h3>Biggest improvement</h3>
            <p>
              I became more patient with setup. At the start, it was easy to focus only on the final
              result, but manufacturing showed me that accuracy begins before the machine starts.
            </p>
          </article>
          <article>
            <Lightbulb size={24} />
            <h3>Most important lesson</h3>
            <p>
              Small choices matter. A clamp position, a measurement check, or a cleaner tack weld can
              change the quality of the finished work.
            </p>
          </article>
          <article>
            <Medal size={24} />
            <h3>Work I am proud of</h3>
            <p>
              I am proud of the CNC and welding evidence because it shows real progress, not just a
              perfect final photo. The process is what makes the work meaningful.
            </p>
          </article>
        </div>
      </section>

      <footer>
        <div>
          <Hammer size={22} aria-hidden="true" />
          <strong>Tejas Kaushik</strong>
          <span>TMJ Manufacturing ePortfolio · 2025-26</span>
        </div>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}

export default App;

import Image from 'next/image'
import Effects from '@/components/Effects'
import Gallery from '@/components/Gallery'
import Menu from '@/components/Menu'

const screens = (folder: string, list: [string, string][]) =>
  list.map(([file, label]) => [`/assets/${folder}/${file}.png`, label] as [string, string])

const cases = [
  {
    name: 'Faveo IT Service Desk',
    kind: 'Enterprise UI/UX redesign',
    summary: 'Recreated and enhanced the Faveo Helpdesk web interface, with clearer ticket management, stronger information hierarchy and a structured design system.',
    problem: 'Agents struggled to tell overdue tickets from open ones quickly.',
    approach: 'Mapped the agent journey from ticket to resolution and colour-coded status.',
    outcome: 'Enterprise UI ready for handoff, with a full design system.',
    tools: ['Figma', 'Design System', 'Enterprise UX'],
    link: 'https://www.figma.com/proto/E3KE7ReBy4z0uOrqFotOmr/desk?node-id=59-2&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=40%3A50&page-id=37%3A45',
    wide: true,
    screens: screens('faveo', [['tickets', 'My tickets'], ['ticket-detail', 'Ticket detail'], ['design-system', 'Design system']]),
  },
  {
    name: 'Pizza Delivery App',
    kind: 'Mobile UI/UX case study',
    summary: 'End-to-end mobile design for a pizza delivery platform, from user research and wireframes to a high-fidelity interactive prototype.',
    problem: 'Cluttered ordering apps lead to high cart drop-off.',
    approach: 'Studied Pizza Hut, Swiggy and Zomato, then designed card-based screens with three-tab navigation.',
    outcome: 'A full prototype flow from login to account.',
    tools: ['Figma', 'User Research', 'Prototyping'],
    link: 'https://www.figma.com/proto/CbVIWK5mpyKuDI570u2MUW/Pizza-app?node-id=6-28&scaling=scale-down&content-scaling=fixed&starting-point-node-id=6%3A28&page-id=0%3A1',
    wide: false,
    screens: screens('pizza', [['home', 'Home'], ['deals', 'Deals'], ['menu', 'Menu'], ['login', 'Login'], ['signup', 'Sign up'], ['otp', 'OTP'], ['account', 'Account']]),
  },
  {
    name: 'Fitness Tracker App',
    kind: 'AI-assisted mobile UI design',
    summary: 'A fitness tracking app designed with Google Stitch, covering authentication, workouts, activity monitoring and HIIT sessions.',
    problem: 'People need their fitness goals and daily activity in one clear place.',
    approach: 'Planned onboarding, workout and tracking journeys, then designed the screens.',
    outcome: 'An interactive prototype with eight screens.',
    tools: ['Google Stitch', 'Mobile UX', 'Prototyping'],
    link: 'https://stitch.withgoogle.com/preview/6539113076398028289?node-id=2d4e9f5f3b1945598b7c7f53bfe3af93',
    wide: false,
    screens: screens('fitness', [['home', 'Home'], ['workout', 'Workout'], ['activity', 'Activity'], ['activity1', 'Details'], ['hiit', 'HIIT'], ['login', 'Login'], ['otp', 'OTP'], ['inbox', 'Inbox']]),
  },
]

const more = [
  ['E-Commerce Store', 'WordPress and Elementor store with a customised theme, SEO and responsive product pages.', 'https://stylebazaar.ct.ws/'],
  ['Gaming Community Platform', 'Full-stack web app built with HTML, CSS, Bootstrap, PHP and MySQL.', 'https://gaminghubstore.ct.ws/'],
  ['Restaurant Website', 'Responsive restaurant interface built with HTML and CSS.', ''],
]

const jobs = [
  { period: '2026 – Present', role: 'WordPress Developer & UI/UX Designer', company: 'Ladybird Web Solution', points: [] as string[] },
  {
    period: 'Feb 2026 – May 2026', role: 'WordPress Developer Intern', company: 'Faveo IT Solutions',
    points: ['Developed and customised WordPress themes and plugins for client projects', 'Turned Figma designs into responsive WordPress layouts', 'Improved interfaces using Adobe XD and Figma wireframes'],
  },
  {
    period: 'Jun 2024 – Jul 2024', role: 'Web Developer Intern', company: 'NEOWEP Software Technology',
    points: ['Built responsive websites with HTML, CSS, JavaScript and Bootstrap', 'Designed mockups and wireframes in Figma and Adobe XD', 'Applied SEO and performance basics'],
  },
]

const skills = [
  ['UI/UX design', ['Figma', 'Adobe XD', 'Google Stitch', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems']],
  ['WordPress', ['WordPress', 'Elementor', 'Theme Customisation', 'Plugins', 'SEO']],
  ['Front end', ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Responsive Design']],
  ['Back end and tools', ['PHP', 'Python', 'MySQL', 'Git & GitHub', 'cPanel', 'AWS Cloud']],
] as [string, string[]][]

const process = [
  ['Research', 'Understand users, pain points and business goals.'],
  ['Define', 'Sketch wireframes and structure the information.'],
  ['Design', 'Build high-fidelity screens on a consistent system.'],
  ['Test', 'Prototype, gather feedback and refine.'],
]

const external = { target: '_blank', rel: 'noreferrer' }

export default function Home() {
  return (
    <>
      <Effects />
      <header className="top">
        <div className="wrap bar">
          <a href="#home" className="brand">Bharanidharan M</a>
          <Menu />
        </div>
      </header>

      <main id="home">
        <section className="hero wrap">
          <video className="hero-video" src="/assets/gemini_generated_video_20e7c3a4.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
          <div className="intro">
            <Image className="avatar" src="/assets/profile.jpg" alt="Bharanidharan M" width={104} height={104} priority />
            <p className="status">Currently at Ladybird Web Solution</p>
            <h1 aria-label="UI/UX Designer & WordPress Developer">
              {['UI/UX', 'Designer', '&', 'WordPress', 'Developer'].map((word, i) => (
                <span key={word} className="word" aria-hidden="true"><span className={i < 2 ? 'gradient' : undefined} style={{ animationDelay: `${0.15 + i * 0.1}s` }}>{word}</span>{' '}</span>
              ))}
            </h1>
            <p className="lead">I&apos;m Bharanidharan M. I design clear, user-friendly interfaces and build them into fast, responsive websites.</p>
            <div className="actions">
              <a className="btn primary" href="#work">View case studies</a>
              <a className="btn" href="/assets/Bharanidharan_Resume.pdf" download="Bharanidharan_M_Resume.pdf">Download CV</a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].map(n => <span key={n}>User Research ✦ Wireframing ✦ UI Design ✦ Prototyping ✦ Design Systems ✦ WordPress ✦ Responsive Web ✦ SEO ✦ </span>)}
          </div>
        </div>

        <section id="work" className="wrap">
          <h2 data-reveal>Selected work</h2>
          {cases.map(c => (
            <article className="case" data-reveal key={c.name}>
              <div>
                <p className="kicker">{c.kind}</p>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
                <dl>
                  <dt>Problem</dt><dd>{c.problem}</dd>
                  <dt>Approach</dt><dd>{c.approach}</dd>
                  <dt>Outcome</dt><dd>{c.outcome}</dd>
                </dl>
                <ul className="tags">{c.tools.map(t => <li key={t}>{t}</li>)}</ul>
                <a className="btn primary" href={c.link} {...external}>Open prototype ↗</a>
              </div>
              <Gallery name={c.name} screens={c.screens} wide={c.wide} />
            </article>
          ))}
          <div className="grid three">
            {more.map(([name, text, link]) => (
              <article className="card" data-reveal key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
                {link && <a className="text-link" href={link} {...external}>Visit site ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap">
          <div className="with-video">
          <div>
          <h2 data-reveal>Experience</h2>
          {jobs.map(j => (
            <div className="row" data-reveal key={j.company}>
              <p className="muted">{j.period}</p>
              <div>
                <h3>{j.role}</h3>
                <p className="company">{j.company}</p>
                {j.points.length > 0 && <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>}
              </div>
            </div>
          ))}
          <h2 data-reveal className="sub-heading">Education</h2>
          <div className="row" data-reveal>
            <p className="muted">2024 – 2026</p>
            <div><h3>Master of Computer Applications (MCA)</h3><p className="company">Alagappa University, Karaikudi</p></div>
          </div>
          <div className="row" data-reveal>
            <p className="muted">2021 – 2024</p>
            <div><h3>B.Sc. Computer Science</h3><p className="company">Government Arts College, Dharmapuri</p></div>
          </div>
          </div>
          <video className="side-video" src="/assets/gemini_generated_video_098ff28c.mp4" muted loop playsInline preload="none" aria-hidden="true" />
          </div>
        </section>

        <section id="skills" className="wrap">
          <h2 data-reveal>Skills</h2>
          <div className="grid four">
            {skills.map(([name, items]) => (
              <div className="card" data-reveal key={name}>
                <h3>{name}</h3>
                <ul className="tags">{items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="wrap">
          <div className="with-video">
          <div>
          <h2 data-reveal>How I work</h2>
          <ol className="grid four steps">
            {process.map(([name, text]) => <li className="card" data-reveal key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
          </div>
          <video className="side-video" src="/assets/gemini_generated_video_b7aa3dc3.mp4" muted loop playsInline preload="none" aria-hidden="true" />
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2 data-reveal>Let&apos;s work together</h2>
            <p>Based in Dharmapuri, Tamil Nadu. Open to opportunities across India and remote.</p>
            <div className="actions">
              <a className="btn primary" href="mailto:bharanid134@gmail.com">bharanid134@gmail.com</a>
              <a className="btn" href="tel:+917010644408">+91 70106 44408</a>
              <a className="btn" href="https://linkedin.com/in/bharanidharan-m" {...external}>LinkedIn</a>
              <a className="btn" href="https://github.com/bharanidharan70" {...external}>GitHub</a>
            </div>
            <p className="copy">© 2026 Bharanidharan M</p>
          </div>
        </section>
      </main>
    </>
  )
}

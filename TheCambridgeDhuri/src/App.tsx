import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { ArrowRight, BookOpen, Heart, Laptop, Menu, Music2, Phone, Sprout, Trophy, Users, X } from 'lucide-react'
import school from './data/school.json'

const eduOmnivaLoginUrl = import.meta.env.VITE_EDUOMNIVA_LOGIN_URL?.trim()
const admissionsFormUrl = import.meta.env.VITE_ADMISSIONS_FORM_URL?.trim()
function goToEduOmniva() {
  if (eduOmnivaLoginUrl) window.location.assign(eduOmnivaLoginUrl)
  else window.dispatchEvent(new Event('eduomniva:missing'))
}
function goToAdmissionsForm() {
  if (admissionsFormUrl) window.location.assign(admissionsFormUrl)
  else window.dispatchEvent(new Event('admissions-form:missing'))
}

function Header() {
  const [open, setOpen] = useState(false)
  const [loginMessage, setLoginMessage] = useState('')
  useEffect(() => {
    const showLoginConfiguration = () => setLoginMessage('EduOmniva sign-in is not configured yet. Add VITE_EDUOMNIVA_LOGIN_URL to the site environment.')
    const showAdmissionsConfiguration = () => setLoginMessage('The admissions form is not configured yet. Add VITE_ADMISSIONS_FORM_URL to the site environment.')
    window.addEventListener('eduomniva:missing', showLoginConfiguration)
    window.addEventListener('admissions-form:missing', showAdmissionsConfiguration)
    return () => {
      window.removeEventListener('eduomniva:missing', showLoginConfiguration)
      window.removeEventListener('admissions-form:missing', showAdmissionsConfiguration)
    }
  }, [])
  return <>
    <div className="topline"><div className="shell topline-inner"><span>Welcome to The Cambridge School, Dhuri</span><div><a href={`tel:${school.phone.replaceAll(' ', '')}`}><Phone size={14} />{school.phone}</a><a href={`mailto:${school.email}`}>{school.email}</a><a className="portal-link" href="#login" onClick={(e) => { e.preventDefault(); goToEduOmniva() }}>Login <ArrowRight size={14} /></a></div></div></div>
    {loginMessage && <div className="config-note" role="status">{loginMessage}<button aria-label="Dismiss" onClick={() => setLoginMessage('')}><X size={15} /></button></div>}
    <header className="site-header"><div className="shell nav-row">
      <Link className="brand" to="/" aria-label="The Cambridge School home"><img src="/images/school-logo.png" alt="Cambridge School crest"/><span className="brand-rule"/><span className="brand-copy"><strong>THE CAMBRIDGE<br/>SCHOOL, DHURI</strong><em>{school.tagline}</em></span></Link>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{school.navigation.map((item) => <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'active' : ''}>{item.label}</NavLink>)}<button className="nav-login" onClick={goToEduOmniva}>Login <ArrowRight size={16}/></button></nav>
    </div></header>
  </>
}

function Footer() {
  return <footer className="footer"><div className="shell footer-grid"><div className="footer-brand"><img src="/images/school-logo.png" alt=""/><div><b>The Cambridge School, Dhuri</b><span>{school.tagline}</span></div></div><div><h3>Explore</h3><Link to="/about">Our school</Link><Link to="/academics">Academics</Link><Link to="/admissions">Admissions</Link><Link to="/privacy-policy">Privacy Policy</Link></div><div><h3>Get in touch</h3><a href={`tel:${school.phone.replaceAll(' ', '')}`}>{school.phone}</a><a href={`mailto:${school.email}`}>{school.email}</a><span>{school.address}</span></div><div className="footer-portal"><h3>Parent & student portal</h3><p>Access school services through EduOmniva.</p><a href="#eduomniva" onClick={(e) => {e.preventDefault();goToEduOmniva()}}>Go to EduOmniva <ArrowRight size={15}/></a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} The Cambridge School, Dhuri</span><span>Learning with purpose. Growing with confidence.</span></div></footer>
}

const iconMap = {book: BookOpen, sparkles: Laptop, trophy: Trophy, music: Music2, heart: Heart, sprout: Sprout}
function Home() {
  return <>
    <main>
      <section className="hero"><div className="shell hero-layout"><div className="hero-students"><img src="/images/students-uniform.png" alt="Students in Cambridge School uniforms"/></div><div className="hero-copy"><h1><span>Inspiring Young Minds.</span><br/><i>Shaping Bright Futures.</i></h1><p className="hero-text">A learning environment where knowledge, values and opportunities come together to help every child discover their true potential.</p><div className="hero-actions"><Link className="button button-gold" to="/about">Explore Our School <ArrowRight size={17}/></Link><a className="button button-outline" href={admissionsFormUrl || '#admissions-form'} onClick={(e) => {e.preventDefault();goToAdmissionsForm()}}>Enquire for Admission <ArrowRight size={17}/></a></div></div><div className="hero-art"><img src="/images/campus.png" alt="The Cambridge School campus at golden hour"/><div className="art-badge"><img src="/images/school-logo.png" alt=""/><span>Learning<br/>for life</span></div></div></div>
        <div className="shell pillar-bar">{school.pillars.map((pillar) => {const Icon = iconMap[pillar.icon as keyof typeof iconMap]; return <div className="pillar" key={pillar.title}><Icon size={24}/><span>{pillar.title}<b>{pillar.subtitle}</b></span></div>})}</div>
      </section>
      <section className="stats-wrap"><div className="shell stats">{school.stats.map((stat, index)=><div className="stat" key={stat.label}><span className="stat-icon">{index===0||index===3?<Users size={31}/>:index===1?<Trophy size={31}/>:<BookOpen size={31}/>}</span><div><b>{stat.value}</b><span>{stat.label}</span></div></div>)}</div></section>
      <section className="welcome section shell"><div className="section-heading"><span className="eyebrow">A tradition of possibility</span><h2>Every child has a future<br/>worth <i>discovering.</i></h2></div><div className="welcome-copy"><p>At Cambridge, learning reaches beyond the classroom. We bring together strong academics, caring guidance and opportunities to explore—so students grow into capable, thoughtful and confident people.</p><Link className="text-link" to="/about">Get to know our school <ArrowRight size={16}/></Link></div></section>
      <section className="cta-section shell"><div><span className="eyebrow">Your next chapter starts here</span><h2>Come grow with us.</h2><p>Discover a school community where every day brings a new possibility.</p></div><a className="button button-gold" href={admissionsFormUrl || '#admissions-form'} onClick={(e) => {e.preventDefault();goToAdmissionsForm()}}>Explore admissions <ArrowRight size={17}/></a></section>
    </main>
  </>
}

function ChairmanMessage() {
  return <section className="chairman-section"><div className="shell chairman-layout"><div className="chairman-image"><img src="/images/chairman.png" alt="Mr. Makhan Lal Garg, Chairman"/><span className="image-ornament">A message from our chairman</span></div><div className="chairman-copy"><span className="eyebrow">Leadership with vision</span><h2>Building a foundation<br/>for <i>lifelong learning.</i></h2><p>Our purpose is to nurture each child’s potential into confidence, character and a lifelong love of learning. We believe education should prepare young people for life as well as exams.</p><blockquote>“Education is not just about preparing children for exams, but preparing them for life.”</blockquote><div className="signature"><b>Mr. Makhan Lal Garg</b><span>Chairman, The Cambridge School</span></div></div></div></section>
}

const pageDetails: Record<string,{eyebrow:string,title:string,copy:string,items:string[]}> = {
  '/about': {eyebrow:'Our school',title:'A place to learn, lead & belong.',copy:'The Cambridge School, Dhuri is committed to helping students grow through learning, character and meaningful opportunity. Our community brings families and educators together around a shared belief in every child’s potential.',items:['A caring and encouraging school community','Learning that connects knowledge with real life','Room for every student to find their strengths']},
  '/academics': {eyebrow:'Academics',title:'Curiosity is the beginning of discovery.',copy:'Our academic programme combines a strong foundation with active, thoughtful learning. Students are encouraged to ask questions, build understanding and take pride in their progress.',items:['CBSE curriculum','Classes from Nursery to XII','Learning spaces designed for exploration']},
  '/admissions': {eyebrow:'Admissions',title:'A bright future begins with a welcome.',copy:'We would be glad to help your family learn more about The Cambridge School. Connect with our admissions team for information about availability, school visits and the application process.',items:['Speak with our admissions team','Arrange a campus visit','Get guidance on the next steps']},
  '/campus-life': {eyebrow:'Campus life',title:'More ways to learn. More room to grow.',copy:'A full school experience makes space for sport, creativity, friendships and new interests. Students are encouraged to take part, try new things and build skills that stay with them.',items:['Sports and physical wellbeing','Creative arts and activities','Values, friendships and life skills']},
  '/parent-corner': {eyebrow:'Parent corner',title:'A strong partnership helps students thrive.',copy:'Families are essential partners in a child’s learning journey. For school updates and student services, the EduOmniva portal is available to Cambridge families.',items:['School updates and communication','Student services through EduOmniva','Contact the school for family support']},
  '/contact': {eyebrow:'Contact us',title:'We’d love to hear from you.',copy:'Get in touch with The Cambridge School, Dhuri. Our team can help with general questions, admissions enquiries and information about the school.',items:[school.phone,school.email,school.address]},
}

function InfoPage({path}:{path:string}) {
 const detail=pageDetails[path]
 return <main className="info-page">{path !== '/about'&&<div className="info-hero"><div className="shell"><span className="eyebrow">{detail.eyebrow}</span><h1>{detail.title}</h1><p>{detail.copy}</p>{path==='/admissions'&&<a className="button button-gold" href={admissionsFormUrl || '#admissions-form'} onClick={(e) => {e.preventDefault();goToAdmissionsForm()}}>Start your application <ArrowRight size={17}/></a>}</div></div>}{path==='/about'&&<ChairmanMessage/>}<div className="shell info-content"><div className="info-card"><h2>{path==='/contact'?'Reach the school':'At a glance'}</h2>{detail.items.map((item,i)=><div className="info-item" key={item}><span>0{i+1}</span><b>{item}</b></div>)}{path==='/parent-corner'&&<a className="button button-gold" href="#eduomniva" onClick={e=>{e.preventDefault();goToEduOmniva()}}>Open EduOmniva <ArrowRight size={17}/></a>}</div><div className="info-side"><span className="eyebrow">The Cambridge difference</span><h2>Helping every learner find their path.</h2><p>Great learning grows from trust, encouragement and the chance to explore. That is the spirit we bring to each school day.</p><a className="text-link" href={admissionsFormUrl || '#admissions-form'} onClick={(e) => {e.preventDefault();goToAdmissionsForm()}}>Take the next step <ArrowRight size={16}/></a></div></div></main>
}

function PrivacyPolicyPage() {
  return <main className="privacy-page">
    <div className="info-hero"><div className="shell"><span className="eyebrow">Your information</span><h1>Privacy Policy</h1><p>How The Cambridge School, Dhuri handles information when you visit this website or contact us through it.</p><span className="privacy-updated">Last updated: 3 December 2026</span></div></div>
    <div className="shell privacy-content">
      <section className="privacy-intro"><p>This policy applies to the public website of The Cambridge School, Dhuri. It describes the information involved in using this website and the choices available to you. It does not replace the school’s notices for admissions, student records, or services provided by EduOmniva.</p><p>CBSE affiliation rules separately require affiliated schools to publish prescribed school information and mandatory public disclosures. This privacy notice describes the website’s handling of information and does not replace those disclosures.</p></section>
      <section className="privacy-card">
        <h2>Information handled through this website</h2>
        <div className="privacy-section"><h3>When you contact the school</h3><p>This website does not have an enquiry form or create a school account. If you choose an email link, your device opens your email application with the school’s address. Information is sent to the school only if you choose to send the message. The school may use the details you provide to respond to your enquiry and follow up on it.</p></div>
        <div className="privacy-section"><h3>Technical information</h3><p>When your browser loads this website, technical connection information such as your IP address, browser details, and request time is sent to the hosting service so it can deliver and protect the site. The website does not use analytics or advertising tracking scripts.</p></div>
        <div className="privacy-section"><h3>EduOmniva and other external services</h3><p>Links to EduOmniva take you to a separate service. If you choose to use it, information you provide there is handled by EduOmniva under its own terms and privacy practices. Please use EduOmniva for student or account information and contact EduOmniva or the school about information held in that service.</p></div>
      </section>
      <section className="privacy-card">
        <h2>How information is used and protected</h2>
        <div className="privacy-section"><h3>Use and sharing</h3><p>The school uses messages sent to it to respond to the matter raised. Information may be handled by service providers that support website hosting or school email, and may be disclosed where required by law. The school does not sell personal information collected through this website.</p></div>
        <div className="privacy-section"><h3>Children’s information</h3><p>This website is intended for families and the wider school community. Parents or guardians should make enquiries on behalf of children. Please do not include sensitive student records or identity documents in a general website enquiry.</p></div>
        <div className="privacy-section"><h3>Retention and security</h3><p>The website itself does not store enquiry submissions. Messages you send are retained in the school’s email systems according to the school’s operational and legal requirements. The school and its service providers use safeguards for the services they operate, but information sent over the internet may still carry risk.</p></div>
      </section>
      <section className="privacy-card">
        <h2>Your questions and requests</h2>
        <div className="privacy-section"><p>For a question about this policy or information in a message you sent to the school, contact <a href={`mailto:${school.email}`}>{school.email}</a> or call <a href={`tel:${school.phone.replaceAll(' ', '')}`}>{school.phone}</a>. The school will review requests in line with applicable requirements. For information in an EduOmniva account, use the support or privacy contact provided by EduOmniva.</p><p>We may update this policy when the website or the way it handles information changes. The latest version and its update date will appear on this page.</p></div>
      </section>
      <Link className="text-link privacy-back" to="/">Return to the home page <ArrowRight size={16}/></Link>
    </div>
  </main>
}

export default function App() {
 return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/privacy-policy" element={<PrivacyPolicyPage/>}/>{Object.keys(pageDetails).map(path=><Route key={path} path={path} element={<InfoPage path={path}/>}/>) }<Route path="*" element={<Home/>}/></Routes><Footer/></>
}

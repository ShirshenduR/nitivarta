'use client';

import Image from 'next/image';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  Brain,
  Building,
  Check,
  ChevronRight,
  Eye,
  Facebook,
  Globe,
  Instagram,
  Layers,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Rocket,
  Search,
  Send,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  FormEvent,
  ReactNode,
  useEffect,
  useState,
} from 'react';

const EMAIL = 'contact.nitivarta@gmail.com';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#services' },
  { label: 'Intelligence', href: '#intelligence' },
  { label: 'Approach', href: '#approach' },
];

const services = [
  {
    number: '01',
    title: 'Corporate Strategy & Communications',
    icon: Building,
    accent: 'blue',
    description:
      'Positioning, reputation and communications that make your brand impossible to misread.',
    items: [
      'Brand Strategy & Positioning',
      'Corporate Communications',
      'Digital Marketing & Social Media Management',
      'Public Relations & Reputation Management',
      'Leadership Branding',
      'Crisis Communication',
      'AI Consulting & Digital Transformation',
      'Employer Branding',
    ],
  },
  {
    number: '02',
    title: 'Political & Election Management',
    icon: Target,
    accent: 'orange',
    description:
      'Campaign intelligence and narrative execution for high-stakes public moments.',
    items: [
      'Campaign Strategy',
      'Election War Room Management',
      'Political Communication',
      'Narrative Building',
      'Manifesto & Speech Support',
      'Public Sentiment Analysis',
      'Influencer & Volunteer Network Management',
      'Rapid Response & Digital Monitoring',
    ],
  },
  {
    number: '03',
    title: 'Creative & Digital Services',
    icon: Layers,
    accent: 'green',
    description:
      'Ideas, content and digital experiences designed to earn attention and action.',
    items: [
      'Content Strategy',
      'Graphic Design',
      'Video Production',
      'Motion Graphics',
      'Performance Marketing',
      'Website & Digital Experience',
    ],
  },
];

const values = [
  { title: 'Integrity', icon: Shield, text: 'Building trust through transparency and accountability.', tone: 'blue' },
  { title: 'Innovation', icon: Lightbulb, text: 'Leveraging technology and creativity to stay ahead.', tone: 'orange' },
  { title: 'Excellence', icon: Award, text: 'Delivering quality with precision and purpose.', tone: 'blue' },
  { title: 'Collaboration', icon: Users, text: 'Growing through meaningful partnerships.', tone: 'green' },
  { title: 'Impact', icon: TrendingUp, text: 'Focusing on outcomes that create lasting value.', tone: 'orange' },
];

const intelligenceTabs = [
  {
    label: 'Listen',
    title: 'Find the signal in the noise.',
    text: 'Digital listening, sentiment analysis and narrative mapping help you understand what audiences are saying—and where the conversation is heading.',
    points: ['Digital Listening & Monitoring', 'Sentiment & Narrative Mapping', 'Audience Insights'],
  },
  {
    label: 'Understand',
    title: 'Turn data into direction.',
    text: 'Consumer and voter behaviour analysis, competitor intelligence and predictive trends become practical decisions, not dashboards that collect dust.',
    points: ['Consumer & Voter Behaviour', 'Competitor Intelligence', 'Predictive Trend Analysis'],
  },
  {
    label: 'Activate',
    title: 'Move with precision.',
    text: 'AI-assisted content, performance dashboards and rapid response capabilities keep every campaign aligned, relevant and adaptable.',
    points: ['AI-Assisted Content', 'Performance Dashboards', 'Rapid Response'],
  },
];

const sectors = [
  'Corporate & Enterprise',
  'Government & Public Institutions',
  'Political Campaigns & Public Affairs',
  'Manufacturing & Industrial Businesses',
  'Consumer Brands',
  'Education',
  'Healthcare',
  'Infrastructure',
  'Technology & Startups',
  'Non-Profit Organizations',
];

const capabilities = [
  'Strategic Consulting',
  'Brand Building',
  'Corporate Communications',
  'Election Management',
  'AI Integration',
  'Digital Transformation',
  'Media Strategy',
  'Research & Analytics',
  'Reputation Management',
  'Public Engagement',
  'Creative & Content Production',
  'Performance Marketing',
];

const processSteps = [
  { title: 'Research', icon: Search, text: 'Listen, analyse and understand the landscape.' },
  { title: 'Strategy', icon: Target, text: 'Turn insight into a clear point of view.' },
  { title: 'Create', icon: Lightbulb, text: 'Build the story, content and experience.' },
  { title: 'Execute', icon: Rocket, text: 'Launch with focus, speed and precision.' },
  { title: 'Measure', icon: BarChart3, text: 'Track response, sentiment and performance.' },
  { title: 'Optimize', icon: TrendingUp, text: 'Learn, refine and keep moving forward.' },
];

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/nitivartapr/', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/niti.varta/', icon: Instagram },
  { name: 'X / Twitter', href: 'https://x.com/nitivarta', icon: XSocial },
  { name: 'Facebook', href: 'https://m.facebook.com/nitivarta', icon: Facebook },
];

function XSocial({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" fill="currentColor" />
    </svg>
  );
}

function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  role,
  'aria-label': ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  role?: string;
  'aria-label'?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      role={role}
      aria-label={ariaLabel}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ number, children, light = false }: { number: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? 'section-label-light' : ''}`}>
      <span>{number}</span>
      <span className="label-line" />
      <span>{children}</span>
    </div>
  );
}

function Logo({ className = '' }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/images/nitivarta-logo.webp"
      alt="Nitivarta Media and Consultancy Pvt. Ltd."
      width={619}
      height={132}
      priority
    />
  );
}

function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 1400);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          role="status"
          aria-live="polite"
          aria-label="Loading Nitivarta website"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          <div className="loading-grid" aria-hidden="true" />
          <div className="loading-glow loading-glow-one" aria-hidden="true" />
          <div className="loading-glow loading-glow-two" aria-hidden="true" />
          <div className="loading-content">
            <div className="loading-brand" aria-hidden="true">
              <span className="loading-orbit loading-orbit-one" />
              <span className="loading-orbit loading-orbit-two" />
              <span className="loading-spark loading-spark-one" />
              <span className="loading-spark loading-spark-two" />
              <span className="loading-spark loading-spark-three" />
              <Logo className="loading-logo" />
            </div>
            <div className="loading-tagline" aria-hidden="true">
              STRATEGY <i>·</i> INTELLIGENCE <i>·</i> INFLUENCE
            </div>
            <div className="loading-progress" aria-hidden="true"><span /></div>
            <span className="loading-status">LOADING YOUR NEXT CHAPTER</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navigateFromMenu = (href: string) => {
    setMenuOpen(false);
    // Wait for the menu exit animation before scrolling. Closing it during the
    // native anchor action can cancel the scroll on mobile browsers.
    window.setTimeout(() => {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }, 300);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner container">
        <a
          className="logo-link"
          href="#top"
          aria-label="Nitivarta home"
          onClick={(event) => {
            if (menuOpen) {
              event.preventDefault();
              navigateFromMenu('#top');
            } else {
              setMenuOpen(false);
            }
          }}
        >
          <Logo />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button-small header-cta" href="#contact">
          Let&apos;s talk <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mobile-nav-inner">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    navigateFromMenu(item.href);
                  }}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight size={18} />
                </a>
              ))}
              <a
                className="button"
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  navigateFromMenu('#contact');
                }}
              >
                Start a conversation <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: 'easeOut' as const },
  });

  return (
    <section className="hero hero-banner" id="top">
      <Image
        className="hero-banner-image"
        src="/images/hero-india-campaign.jpg"
        alt="Indian creative team collaborating on a brand campaign"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-banner-overlay" aria-hidden="true" />
      <div className="container hero-banner-content">
        <div className="hero-copy">
          <motion.div className="eyebrow" {...enter(0.05)}>
            <span className="eyebrow-dot" /> STRATEGIC COMMUNICATIONS <span className="eyebrow-slash">/</span> INDIA
          </motion.div>
          <h1>
            <span className="hero-line"><motion.span {...enter(0.12)}>We turn</motion.span></span>
            <span className="hero-line"><motion.span {...enter(0.2)}>attention</motion.span></span>
            <span className="hero-line"><motion.span {...enter(0.28)}>into <em>impact.</em></motion.span></span>
          </h1>
          <motion.p className="hero-description" {...enter(0.4)}>
            Nitivarta brings strategy, intelligence and creativity together to help organisations build powerful brands, shape public perception and deliver measurable impact.
          </motion.p>
          <motion.div className="hero-actions" {...enter(0.5)}>
            <a className="button button-primary" href="#contact">Start a conversation <ArrowUpRight size={18} /></a>
            <a className="button button-ghost" href="#services">Explore our expertise <ArrowRight size={17} /></a>
          </motion.div>
          <motion.div className="hero-signals" {...enter(0.6)}>
            <span><i /> AI-POWERED</span><span><i /> RESEARCH-LED</span><span><i /> OUTCOME-FOCUSED</span>
          </motion.div>
        </div>
      </div>
      <div className="hero-banner-note">
        <MapPin size={18} />
        <span><strong>ROOTED IN INDIA</strong><small>LOCAL INSIGHT · NATIONAL REACH</small></span>
      </div>
      <div className="container hero-bottom">
        <div><span>01</span><strong>Strategy</strong><small>Clarity before execution.</small></div>
        <div><span>02</span><strong>Intelligence</strong><small>Data before instinct.</small></div>
        <div><span>03</span><strong>Influence</strong><small>Impact beyond reach.</small></div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>SCROLL TO DISCOVER</span><ArrowRight size={17} /></a>
      </div>
    </section>
  );
}

function Marquee() {
  const content = (
    <>
      <span>BRAND BUILDING</span><i>✦</i><span>CORPORATE COMMUNICATIONS</span><i>✦</i>
      <span>ELECTION MANAGEMENT</span><i>✦</i><span>DIGITAL EXPERIENCE</span><i>✦</i>
    </>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{content}{content}</div>
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <Reveal><SectionLabel number="01">WHO WE ARE</SectionLabel></Reveal>
        <div className="about-intro">
          <Reveal><h2>Not just an agency.<br /><span>Your growth partner.</span></h2></Reveal>
          <Reveal className="about-copy" delay={0.12}>
            <p>In a world where perception shapes decisions and intelligence drives outcomes, organisations need more than conventional marketing—they need strategic partners.</p>
            <p>Nitivarta blends artificial intelligence, research, creativity and execution to help businesses, governments, institutions and political leaders build influence, strengthen reputation and accelerate growth.</p>
            <a className="text-link" href="#approach">See how we work <ArrowRight size={17} /></a>
          </Reveal>
        </div>
        <div className="vision-grid">
          <Reveal className="vision-card">
            <div className="card-icon"><Eye size={25} /></div>
            <div><span className="card-kicker">OUR VISION</span><h3>Trusted influence.<br />Lasting success.</h3><p>To become India&apos;s most trusted strategic growth and communications partner by transforming ideas into influence and opportunities into lasting success.</p></div>
          </Reveal>
          <Reveal className="vision-card vision-card-accent" delay={0.1}>
            <div className="card-icon"><Target size={25} /></div>
            <div><span className="card-kicker">OUR MISSION</span><h3>Intelligence into<br />meaningful action.</h3><p>To empower organisations and leaders with intelligent strategies, AI-driven insights and impactful communication that creates sustainable growth and meaningful public engagement.</p></div>
          </Reveal>
        </div>
        <Reveal className="values-heading"><h3>Our core</h3><span>THE PRINCIPLES BEHIND EVERY ENGAGEMENT</span></Reveal>
        <div className="values-grid">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={index * 0.06} className={`value-card value-${value.tone}`}>
                <div className="value-icon"><Icon size={22} /></div>
                <h4>{value.title}</h4>
                <p>{value.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <Reveal><SectionLabel number="02" light>WHAT WE DO</SectionLabel></Reveal>
        <div className="services-heading">
          <Reveal><h2>One partner.<br /><span>Every angle of your story.</span></h2></Reveal>
          <Reveal delay={0.1}><p>From the first insight to the final impression, we bring strategy, creativity and execution together under one roof.</p></Reveal>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.1} className="service-reveal">
                <article className={`service-card service-${service.accent}`}>
                  <div className="service-card-top"><div className="service-icon"><Icon size={27} /></div><span>{service.number}</span></div>
                  <h3>{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <ul>{service.items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                  <a className="text-link text-link-light" href="#contact">Discuss your challenge <ArrowUpRight size={16} /></a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Intelligence() {
  const [active, setActive] = useState(0);
  const current = intelligenceTabs[active];

  return (
    <section className="section intelligence-section" id="intelligence">
      <div className="container">
        <div className="intelligence-grid">
          <Reveal className="intelligence-visual-reveal">
            <div className="intelligence-panel">
              <div className="panel-topline"><span>NITIVARTA / AI EDGE</span><span className="status-label"><i /> READY</span></div>
              <div className="radar" aria-hidden="true">
                <div className="radar-ring radar-ring-one" /><div className="radar-ring radar-ring-two" /><div className="radar-ring radar-ring-three" />
                <div className="radar-sweep" />
                <div className="radar-brain"><Brain size={42} strokeWidth={1.25} /></div>
                <span className="radar-node node-one" /><span className="radar-node node-two" /><span className="radar-node node-three" /><span className="radar-node node-four" />
              </div>
              <div className="panel-insights">
                <div><span>SENTIMENT ANALYSIS</span><strong>SIGNAL</strong><small>Audience & narrative cues</small></div>
                <div><span>PREDICTIVE INSIGHTS</span><strong>TREND</strong><small>Forward-looking intelligence</small></div>
              </div>
              <div className="panel-bottom"><span><Sparkles size={14} /> INTELLIGENCE, APPLIED</span><span>01 — 03</span></div>
            </div>
          </Reveal>
          <div className="intelligence-copy">
            <Reveal><SectionLabel number="03">WHY NITIVARTA?</SectionLabel></Reveal>
            <Reveal delay={0.08}><h2>Where strategy<br />meets <span>intelligence.</span></h2><p>Success today demands more than visibility. It requires relevance, credibility and influence. We combine strategic thinking with AI to transform data into insights, insights into action and action into measurable outcomes.</p></Reveal>
            <Reveal className="intelligence-tabs" delay={0.15} role="tablist" aria-label="Intelligence capabilities">
              {intelligenceTabs.map((tab, index) => (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  aria-controls="intelligence-panel"
                  className={active === index ? 'active' : ''}
                  onClick={() => setActive(index)}
                >
                  <span>0{index + 1}</span>{tab.label}<ChevronRight size={16} />
                </button>
              ))}
            </Reveal>
            <AnimatePresence mode="wait">
              <motion.div
                className="intelligence-detail"
                id="intelligence-panel"
                role="tabpanel"
                key={current.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3>{current.title}</h3><p>{current.text}</p>
                <ul>{current.points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Reveal className="capability-strip">
          <span>OUR AI EDGE</span>
          <div>{['AI-Powered Research & Market Intelligence', 'Consumer & Voter Behaviour Analysis', 'Sentiment & Narrative Mapping', 'Predictive Trend Analysis', 'Competitor Intelligence', 'Digital Listening & Monitoring', 'Performance Dashboards', 'AI-Assisted Content & Communication'].map((item) => <span key={item}>{item}</span>)}</div>
        </Reveal>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section className="section impact-section" id="impact">
      <div className="container">
        <Reveal><SectionLabel number="04">OUR IMPACT</SectionLabel></Reveal>
        <div className="impact-heading"><Reveal><h2>Every sector has a story.<br /><span>We know how to tell it.</span></h2></Reveal><Reveal delay={0.1}><p>Different challenges. Different audiences. One integrated approach built around measurable outcomes.</p></Reveal></div>
        <div className="impact-grid">
          <Reveal className="impact-card sectors-card">
            <div className="impact-card-icon"><Users size={24} /></div><span className="card-kicker">SECTORS WE SERVE</span>
            <div className="sector-list">{sectors.map((sector) => <span key={sector}>{sector}</span>)}</div>
          </Reveal>
          <Reveal className="impact-card capabilities-card" delay={0.08}>
            <div className="impact-card-icon"><Layers size={24} /></div><span className="card-kicker">OUR CAPABILITIES</span>
            <div className="capability-list">{capabilities.map((capability) => <span key={capability}>{capability}</span>)}</div>
          </Reveal>
          <Reveal className="impact-card commitment-card" delay={0.16}>
            <div className="commitment-shield"><Shield size={46} /></div>
            <span className="card-kicker">OUR COMMITMENT</span>
            <h3>We don&apos;t just execute campaigns.<br />We build credibility.</h3>
            <p>We strengthen relationships and create lasting influence. Every strategy we design is aligned with our clients&apos; vision, powered by intelligence and focused on delivering measurable results.</p>
            <a className="text-link" href="#contact">Let&apos;s make it happen <ArrowUpRight size={16} /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section approach-section" id="approach">
      <div className="container">
        <Reveal><SectionLabel number="05">OUR FRAMEWORK</SectionLabel></Reveal>
        <div className="approach-heading"><Reveal><h2>From insight to impact.<br /><span>In six deliberate moves.</span></h2></Reveal><Reveal delay={0.1}><p>Every engagement begins with understanding the challenge, followed by strategic planning, creative execution and continuous optimization.</p></Reveal></div>
        <div className="process-grid">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={index * 0.07} className="process-reveal">
                <div className="process-step"><div className="process-icon"><Icon size={23} /></div><span className="process-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="approach-note"><Sparkles size={20} /><p>Strategy is not a document. It is a way of making better decisions—together, continuously.</p><a href="#contact" className="text-link">Start with your challenge <ArrowRight size={16} /></a></Reveal>
      </div>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const organisation = String(data.get('organisation') || '');
    const service = String(data.get('service') || '');
    const message = String(data.get('message') || '');
    const subject = encodeURIComponent(`New website enquiry from ${name || 'Nitivarta visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation || 'Not provided'}\nArea of interest: ${service || 'Not specified'}\n\nMessage:\n${message}`,
    );
    setSubmitted(true);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span>START A CONVERSATION</span><MessageSquare size={21} /></div>
      <div className="form-row">
        <label><span>Your name *</span><input name="name" type="text" placeholder="Full name" required autoComplete="name" /></label>
        <label><span>Work email *</span><input name="email" type="email" placeholder="you@company.com" required autoComplete="email" /></label>
      </div>
      <div className="form-row">
        <label><span>Organisation</span><input name="organisation" type="text" placeholder="Company or initiative" autoComplete="organization" /></label>
        <label><span>I&apos;m interested in</span><select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Corporate Strategy & Communications</option><option>Political & Election Management</option><option>Creative & Digital Services</option><option>Something else</option></select></label>
      </div>
      <label><span>Tell us about your challenge *</span><textarea name="message" placeholder="A little context helps us start the right conversation..." rows={4} required /></label>
      <button className="button button-primary form-submit" type="submit">Send enquiry <Send size={17} /></button>
      <p className="form-note">Submitting opens your email app with your message pre-filled. No data is stored on this website.</p>
      <AnimatePresence>{submitted && <motion.p className="form-status" role="status" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}><Check size={15} /> Your email app should open now. If it doesn&apos;t, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</motion.p>}</AnimatePresence>
    </form>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-orb contact-orb-one" aria-hidden="true" /><div className="contact-orb contact-orb-two" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <Reveal><SectionLabel number="06" light>LET&apos;S BUILD THE FUTURE TOGETHER</SectionLabel></Reveal>
          <Reveal delay={0.08}><h2>Your next chapter<br />starts with <span>hello.</span></h2><p>Every organisation has a story. Every leader has a vision. Every campaign has a purpose. Let&apos;s turn yours into impact.</p></Reveal>
          <Reveal className="contact-details" delay={0.15}>
            <div className="contact-detail"><MapPin size={20} /><div><span>HEAD OFFICE</span><p>Registered Office: Pratap Vihar, Ghaziabad,<br />Uttar Pradesh – 201001</p><p>Corporate Office: Jakkhini, Varanasi,<br />Uttar Pradesh – 221305</p></div></div>
            <div className="contact-detail"><Phone size={20} /><div><span>PHONE NO.</span><a href="tel:+919936736956">+91-9936736956</a><a href="tel:+919415378171">+91-9415378171</a><small>From 10 AM to 07 PM</small></div></div>
            <div className="contact-detail"><Mail size={20} /><div><span>E-MAIL</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
            <div className="contact-detail"><Globe size={20} /><div><span>WEBSITE</span><a href="https://www.nitivarta.com" target="_blank" rel="noreferrer">www.nitivarta.com <ArrowUpRight size={13} /></a></div></div>
          </Reveal>
        </div>
        <Reveal className="form-reveal" delay={0.12}><ContactForm /></Reveal>
      </div>
      <div className="container contact-social-row">
        <span>FOLLOW US</span><div>{socials.map((social) => { const Icon = social.icon; return <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={`Nitivarta on ${social.name}`} title={social.name}><Icon size={19} /></a>; })}</div><span className="social-line" /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top"><a href="#top" className="footer-logo" aria-label="Nitivarta home"><Logo /></a><p>Shaping Narratives.<span>Building Influence.</span>Driving Growth.</p><a className="back-top-link" href="#top">Back to top <ArrowUp size={16} /></a></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Nitivarta Media and Consultancy Pvt. Ltd.</span><span>Strategy <i>·</i> Intelligence <i>·</i> Influence</span></div>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <AnimatePresence>{visible && <motion.a className="scroll-to-top" href="#top" aria-label="Back to top" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}><ArrowUp size={19} /></motion.a>}</AnimatePresence>;
}

export default function Site() {
  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Intelligence />
        <Impact />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </MotionConfig>
  );
}

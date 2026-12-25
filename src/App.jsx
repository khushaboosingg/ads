import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Roundel from './components/Roundel.jsx';

gsap.registerPlugin(ScrollTrigger);

const photos = {
  hero: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2560&q=90',
  machine: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=2200&q=88',
  detail: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1800&q=88',
  experience: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=2400&q=88',
  final: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2560&q=90',
};

const navigation = [
  { label: 'Models', href: '#machine' },
  { label: 'Innovation', href: '#engineering' },
  { label: 'Performance', href: '#design' },
  { label: 'Experience', href: '#experience' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand-mark" href="#home" aria-label="BMW home" onClick={closeMenu}>
        <Roundel className="brand-roundel" />
      </a>
      <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {navigation.map((item, index) => (
          <a key={item.label} href={item.href} onClick={closeMenu}>
            <span className="nav-index">0{index + 1}</span>
            {item.label}
          </a>
        ))}
        <a className="mobile-nav-cta" href="#discover" onClick={closeMenu}>Discover BMW <ArrowUpRight size={16} /></a>
      </nav>
      <a className="header-action" href="#discover">BMW M4 COMPETITION <ArrowUpRight size={14} /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
        {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
      </button>
    </header>
  );
}

function Eyebrow({ children, number }) {
  return <div className="eyebrow"><span>{number}</span><i />{children}</div>;
}

function Stat({ value, unit, label, detail }) {
  return (
    <div className="stat">
      <p className="stat-value"><span data-count={value}>{value}</span><small>{unit}</small></p>
      <p className="stat-label">{label}</p>
      <p className="stat-detail">{detail}</p>
    </div>
  );
}

function App() {
  const rootRef = useRef(null);
  const [activeHotspot, setActiveHotspot] = useState(0);

  useEffect(() => {
    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.hero-image', { scale: 1.12 }, { scale: 1, duration: 2.1, ease: 'power2.out' })
        .fromTo('.hero-copy > *', { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.13 }, '-=1.3')
        .fromTo('.hero-meta > *', { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, '-=0.55');

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element, { y: 38, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 83%', once: true },
        });
      });

      gsap.utils.toArray('[data-parallax]').forEach((image) => {
        gsap.fromTo(image, { yPercent: -5 }, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
        });
      });

      gsap.utils.toArray('.stat-value span').forEach((element) => {
        const endValue = Number(element.dataset.count);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: endValue,
          duration: 1.5,
          ease: 'power2.out',
          snap: { value: 1 },
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          onUpdate: () => { element.textContent = Math.round(counter.value); },
        });
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main ref={rootRef}>
      <Header />
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-media">
          <img className="hero-image" src={photos.hero} alt="BMW performance coupe under dramatic studio lighting" fetchPriority="high" />
        </div>
        <div className="hero-shade" />
        <div className="hero-topline"><span>BMW M / 2025</span><span>THE ORIGINAL M.</span></div>
        <div className="hero-copy">
          <p className="kicker"><span className="kicker-line" /> A NEW ERA OF M</p>
          <h1 id="hero-title">THE FUTURE<br />IS AN <em>ATTITUDE.</em></h1>
          <p className="hero-description">Precision engineered.<br />Emotionally driven.</p>
          <a className="button button-light" href="#machine"><span>DISCOVER THE MACHINE</span><ArrowRight size={17} strokeWidth={1.5} /></a>
        </div>
        <div className="hero-side-note">BUILT FOR THE MOMENT<br /><span>MADE FOR WHAT’S NEXT</span></div>
        <div className="hero-meta">
          <div className="scroll-cue"><ArrowDown size={15} strokeWidth={1.5} /><span>SCROLL TO FEEL IT</span></div>
          <span className="hero-location">MUNICH, GERMANY&nbsp; / &nbsp;48°08' N</span>
          <Roundel className="hero-roundel" />
        </div>
        <div className="hero-index">01 <span>/</span> 05</div>
      </section>

      <section className="machine section-pad" id="machine">
        <div className="section-heading reveal">
          <Eyebrow number="01">THE MACHINE</Eyebrow>
          <div className="machine-heading">
            <h2>MORE THAN<br />A <em>FEELING.</em></h2>
            <p>Some things can’t be explained.<br />Only experienced.</p>
          </div>
        </div>
        <div className="machine-frame image-frame reveal">
          <img data-parallax src={photos.machine} alt="Performance coupe in a sculpted, low-angle view" loading="lazy" />
          <div className="frame-caption"><span>01 — PRESENCE, REDEFINED</span><span>BMW M4 COMPETITION</span></div>
          <div className="frame-crosshair" aria-hidden="true">+</div>
        </div>
        <div className="machine-bottom reveal">
          <span>ENGINEERED TO BE FELT.</span>
          <p>Every line has a purpose. Every response, immediate.<br />This is performance with nothing left to prove.</p>
          <a className="text-link" href="#engineering">MEET THE MACHINE <ArrowRight size={15} /></a>
        </div>
      </section>

      <section className="engineering section-pad" id="engineering">
        <div className="engineering-grid">
          <div className="engineering-copy reveal">
            <Eyebrow number="02">ENGINEERED TO EXCITE</Eyebrow>
            <h2>POWER IS<br />A <em>PROMISE.</em></h2>
            <p className="body-copy">Precision isn’t a number. It’s the split-second between thought and motion. The M TwinPower Turbo inline 6 delivers both, with a voice you feel in your chest.</p>
            <a className="text-link" href="#design">EXPLORE PERFORMANCE <ArrowRight size={15} /></a>
          </div>
          <div className="engineering-image image-frame reveal">
            <img data-parallax src={photos.detail} alt="Sculptural detail of a high-performance vehicle" loading="lazy" />
            <span className="image-coordinate">M TWINPOWER TURBO / 03.0 L</span>
          </div>
        </div>
        <div className="stats-row reveal">
          <Stat value="503" unit="hp" label="M TWINPOWER TURBO" detail="Maximum output" />
          <Stat value="3.4" unit="sec" label="0–60 MPH" detail="Competition xDrive" />
          <Stat value="180" unit="mph" label="TOP SPEED" detail="With M Driver’s Package" />
        </div>
        <div className="engineering-footnote">* BMW M4 Competition Coupe with M xDrive. Figures shown for illustrative purposes.</div>
      </section>

      <section className="design section-pad" id="design">
        <div className="design-heading reveal">
          <Eyebrow number="03">DESIGN WITHOUT COMPROMISE</Eyebrow>
          <h2>FORM FOLLOWS<br /><em>FEELING.</em></h2>
        </div>
        <div className="design-stage image-frame reveal">
          <img src={photos.experience} alt="Sculptural automotive details framed in dramatic light" loading="lazy" />
          <div className="design-wash" />
          <div className="hotspot hotspot-one">
            <button onClick={() => setActiveHotspot(0)} aria-label="Show cockpit detail" aria-pressed={activeHotspot === 0}><span /></button>
          </div>
          <div className="hotspot hotspot-two">
            <button onClick={() => setActiveHotspot(1)} aria-label="Show material detail" aria-pressed={activeHotspot === 1}><span /></button>
          </div>
          <div className="hotspot-card" key={activeHotspot}>
            <span>0{activeHotspot + 1} / DETAIL</span>
            <strong>{activeHotspot === 0 ? 'THE DRIVER, CENTRE STAGE.' : 'CRAFTED TO THE TOUCH.'}</strong>
            <p>{activeHotspot === 0 ? 'A cockpit that puts every response exactly where instinct expects it.' : 'Fine-grain Merino leather. Precision-machined controls. Nothing accidental.'}</p>
          </div>
          <div className="design-caption">THE ART OF THE ARRIVAL <span>— INTERIOR / EXTERIOR</span></div>
        </div>
        <div className="design-foot reveal">
          <p>Designed around a single idea:<br /><em>make every moment matter.</em></p>
          <span>MOVE YOUR CURSOR<br />TO EXPLORE THE DETAILS</span>
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-image">
          <img src={photos.final} alt="BMW performance coupe in a cinematic setting" loading="lazy" />
        </div>
        <div className="experience-overlay" />
        <div className="experience-content reveal">
          <Eyebrow number="04">THE EXPERIENCE</Eyebrow>
          <p className="experience-quote">“The road doesn’t<br />change you.<br /><em>It reveals you.</em>”</p>
          <span className="experience-byline">THE BMW M STATE OF MIND</span>
          <a className="text-link text-link-light" href="#discover">FIND YOUR DRIVE <ArrowRight size={15} /></a>
        </div>
        <div className="experience-side">BUILT AROUND THE DRIVER&nbsp; / &nbsp;SINCE 1972</div>
      </section>

      <section className="discover" id="discover">
        <div className="discover-image">
          <img src={photos.hero} alt="BMW M4 in a dramatic night setting" loading="lazy" />
        </div>
        <div className="discover-shade" />
        <div className="discover-content reveal">
          <Eyebrow number="05">YOUR NEXT CHAPTER</Eyebrow>
          <h2>MAKE EVERY<br />DRIVE <em>MATTER.</em></h2>
          <a className="button button-light" href="#home"><span>EXPLORE BMW</span><ArrowUpRight size={17} strokeWidth={1.5} /></a>
        </div>
        <div className="discover-bottom"><span>BMW M4 COMPETITION</span><span>THE FUTURE IS AN ATTITUDE.</span></div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><Roundel className="footer-roundel" /><span>THE ULTIMATE<br />DRIVING MACHINE.</span></div>
        <span className="footer-copy">© BMW AG 2025 <span>—</span> SHEER DRIVING PLEASURE.</span>
        <a className="footer-back" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}

export default App;

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Analytics } from '@vercel/analytics/react';
import {
  clouds,
  contactItems,
  heroLines,
  navigation,
  projects,
  rainDrops,
  skillGroups,
  socials,
} from './data';
import AboutSection from './components/AboutSection';
import CloudBackground from './components/CloudBackground';
import ContactSection from './components/ContactSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import SplashScreen from './components/SplashScreen';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [darkRain, setDarkRain] = useState(false);
  const [navTime, setNavTime] = useState('system online');
  const [activeSection, setActiveSection] = useState('hero');
  const [showHint, setShowHint] = useState(false);
  const [splashHidden, setSplashHidden] = useState(false);
  const shellRef = useRef(null);
  const projectSectionRef = useRef(null);
  const projectTrackRef = useRef(null);
  const projectCardRefs = useRef([]);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
    });
    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);
    return () => {
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setNavTime(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
          now.getSeconds(),
        ).padStart(2, '0')}`,
      );
    };
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('rain-dark', darkRain);
  }, [darkRain]);

  useEffect(() => {
    const hintIn = window.setTimeout(() => setShowHint(true), 1800);
    const hintOut = window.setTimeout(() => setShowHint(false), 6200);
    return () => {
      window.clearTimeout(hintIn);
      window.clearTimeout(hintOut);
    };
  }, []);

  useEffect(() => {
    const timeline = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => setSplashHidden(true),
    });

    timeline
      .fromTo('.splash-line', { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.38 })
      .to('.splash-progress-fill', { width: '100%', duration: 1 }, '-=0.45')
      .to('.splash-cursor', { opacity: 0, repeat: 4, yoyo: true, duration: 0.16 }, '-=0.8')
      .to('.splash-screen', { opacity: 0, duration: 0.55, delay: 0.35 });

    return () => timeline.kill();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        y: 8,
        opacity: 0,
        stagger: 0.16,
        duration: 0.4,
        ease: 'power2.out',
        delay: 0.2,
      });

      gsap.set('.content-shell .loader-fill', { width: '0%' });

      gsap.utils.toArray(['#about', '#skills']).forEach((sectionRef) => {
        const section = typeof sectionRef === 'string' ? document.querySelector(sectionRef) : sectionRef;
        if (!section) return;

        const reveal = section.querySelector('.section-reveal');
        const loader = section.querySelector('.loader-fill');
        if (!reveal || !loader) return;

        gsap.set(reveal, { autoAlpha: 0, y: 34 });

        ScrollTrigger.create({
          trigger: section,
          start: 'top 74%',
          end: 'bottom 30%',
          onEnter: () => {
            gsap.to(reveal, { autoAlpha: 1, y: 0, duration: 0.62, ease: 'power2.out', overwrite: true });
            gsap.fromTo(loader, { width: '0%' }, { width: '100%', duration: 0.85, ease: 'power2.out', overwrite: true });
          },
          onLeave: () => {
            gsap.to(reveal, { autoAlpha: 0, y: -24, duration: 0.42, ease: 'power2.inOut', overwrite: true });
            gsap.set(loader, { width: '0%' });
          },
          onEnterBack: () => {
            gsap.to(reveal, { autoAlpha: 1, y: 0, duration: 0.62, ease: 'power2.out', overwrite: true });
            gsap.fromTo(loader, { width: '0%' }, { width: '100%', duration: 0.85, ease: 'power2.out', overwrite: true });
          },
          onLeaveBack: () => {
            gsap.to(reveal, { autoAlpha: 0, y: 24, duration: 0.42, ease: 'power2.inOut', overwrite: true });
            gsap.set(loader, { width: '0%' });
          },
        });
      });

      const mm = gsap.matchMedia();

      mm.add('(min-width: 901px)', () => {
        const cards = projectCardRefs.current.filter(Boolean);
        gsap.set(cards, { opacity: 1 });
        gsap.from(cards, {
          scrollTrigger: {
            trigger: projectSectionRef.current,
            start: 'top 72%',
          },
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
        });

        const amount =
          projectTrackRef.current.scrollWidth - projectSectionRef.current.offsetWidth + 60;

        gsap.to(projectTrackRef.current, {
          x: -amount,
          ease: 'none',
          scrollTrigger: {
            trigger: projectSectionRef.current,
            start: 'top top',
            end: `+=${amount + 700}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });
      });

      mm.add('(max-width: 900px)', () => {
        gsap.from('.project-card', {
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 76%',
          },
          y: 34,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
        });
      });
    }, shellRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.2, 0.45, 0.75] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {}
  };

  const handleShellClick = (event) => {
    if (
      event.target.closest(
        'a, button, input, textarea, #contact, #projects',
      )
    ) {
      return;
    }

    setDarkRain((current) => !current);
  };

  const mailtoHref = `mailto:jedittenorio@gmail.com?subject=${encodeURIComponent(
    `Portfolio inquiry from ${form.name || 'a visitor'}`,
  )}&body=${encodeURIComponent(
    `Hi Jed,\n\n${form.message || 'I would like to connect with you.'}\n\nFrom: ${form.name || ''}\nEmail: ${
      form.email || ''
    }`,
  )}`;

  return (
    <div ref={shellRef} className={`app-shell ${darkRain ? 'is-raining' : ''}`} onClick={handleShellClick}>
      <SplashScreen hidden={splashHidden} />
      <CloudBackground clouds={clouds} rainDrops={rainDrops} darkRain={darkRain} />
      <Header navigation={navigation} activeSection={activeSection} navTime={navTime} />
      <div className={`cloud-hint ${showHint ? 'show' : ''}`}>click the sky to make it rain</div>

      <main className="main-shell">
        <HeroSection heroLines={heroLines} />
        <AboutSection />
        <SkillsSection skillGroups={skillGroups} />
        <ProjectsSection
          projects={projects}
          projectSectionRef={projectSectionRef}
          projectTrackRef={projectTrackRef}
          projectCardRefs={projectCardRefs}
        />
        <ContactSection
          socials={socials}
          contactItems={contactItems}
          handleCopy={handleCopy}
          form={form}
          setForm={setForm}
          mailtoHref={mailtoHref}
        />
      </main>

      <footer className="site-footer">JeDev. © 2026 Jed Tenorio. All rights reserved.</footer>
      <Analytics />
    </div>
  );
}

export default App;

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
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

gsap.registerPlugin(ScrollTrigger, Draggable);

function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [darkRain, setDarkRain] = useState(false);
  const [navTime, setNavTime] = useState('system online');
  const [activeSection, setActiveSection] = useState('hero');
  const [showHint, setShowHint] = useState(false);
  const [splashHidden, setSplashHidden] = useState(false);
  const [copiedItem, setCopiedItem] = useState('');
  const shellRef = useRef(null);
  const projectSectionRef = useRef(null);
  const projectTrackRef = useRef(null);
  const projectCardRefs = useRef([]);
  const projectTweenRef = useRef(null);
  const projectWasDraggedRef = useRef(false);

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

        const skillCards = section.id === 'skills' ? section.querySelectorAll('.skill-card') : [];

        gsap.set(reveal, { autoAlpha: 0, y: 34 });
        if (skillCards.length) {
          gsap.set(skillCards, { autoAlpha: 0, y: 24 });
        }

        ScrollTrigger.create({
          trigger: section,
          start: 'top 74%',
          end: 'bottom 30%',
          onEnter: () => {
            gsap.to(reveal, { autoAlpha: 1, y: 0, duration: 0.62, ease: 'power2.out', overwrite: true });
            gsap.fromTo(loader, { width: '0%' }, { width: '100%', duration: 0.85, ease: 'power2.out', overwrite: true });
            if (skillCards.length) {
              gsap.to(skillCards, {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                ease: 'power2.out',
                stagger: 0.1,
                overwrite: true,
              });
            }
          },
          onLeave: () => {
            gsap.to(reveal, { autoAlpha: 0, y: -24, duration: 0.42, ease: 'power2.inOut', overwrite: true });
            gsap.set(loader, { width: '0%' });
            if (skillCards.length) {
              gsap.set(skillCards, { autoAlpha: 0, y: -16 });
            }
          },
          onEnterBack: () => {
            gsap.to(reveal, { autoAlpha: 1, y: 0, duration: 0.62, ease: 'power2.out', overwrite: true });
            gsap.fromTo(loader, { width: '0%' }, { width: '100%', duration: 0.85, ease: 'power2.out', overwrite: true });
            if (skillCards.length) {
              gsap.to(skillCards, {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                ease: 'power2.out',
                stagger: 0.1,
                overwrite: true,
              });
            }
          },
          onLeaveBack: () => {
            gsap.to(reveal, { autoAlpha: 0, y: 24, duration: 0.42, ease: 'power2.inOut', overwrite: true });
            gsap.set(loader, { width: '0%' });
            if (skillCards.length) {
              gsap.set(skillCards, { autoAlpha: 0, y: 24 });
            }
          },
        });
      });

      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        const contactReveal = contactSection.querySelector('.section-reveal');
        const contactTerminal = contactSection.querySelector('.contact-terminal');
        const contactText = contactSection.querySelector('.terminal-text');
        const contactForm = contactSection.querySelector('.terminal-form');

        if (contactReveal && contactTerminal && contactText && contactForm) {
          gsap.set(contactReveal, { autoAlpha: 1, y: 0 });
          gsap.set(contactTerminal, { autoAlpha: 0, y: 40, scale: 0.985 });
          gsap.set([contactText, contactForm], { autoAlpha: 0, y: 24 });

          ScrollTrigger.create({
            trigger: contactSection,
            start: 'top 76%',
            onEnter: () => {
              const tl = gsap.timeline({ defaults: { ease: 'power2.out', overwrite: true } });
              tl.to(contactTerminal, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 })
                .to(contactText, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.3')
                .to(contactForm, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.28');
            },
            onEnterBack: () => {
              const tl = gsap.timeline({ defaults: { ease: 'power2.out', overwrite: true } });
              tl.to(contactTerminal, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 })
                .to(contactText, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.3')
                .to(contactForm, { autoAlpha: 1, y: 0, duration: 0.45 }, '-=0.28');
            },
            onLeaveBack: () => {
              gsap.set(contactTerminal, { autoAlpha: 0, y: 40, scale: 0.985 });
              gsap.set([contactText, contactForm], { autoAlpha: 0, y: 24 });
            },
          });
        }
      }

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

        const projectTween = gsap.to(projectTrackRef.current, {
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

        projectTweenRef.current = projectTween;

        const dragProxy = document.createElement('div');
        let dragStartProgress = 0;

        const draggable = Draggable.create(dragProxy, {
          type: 'x',
          trigger: projectSectionRef.current,
          minimumMovement: 4,
          onPress() {
            dragStartProgress = projectTween.scrollTrigger.progress;
            projectWasDraggedRef.current = false;
            document.body.style.cursor = 'grabbing';
            document.body.style.userSelect = 'none';
          },
          onDrag() {
            const dragDistance = this.x;
            if (Math.abs(dragDistance) > 6) {
              projectWasDraggedRef.current = true;
            }

            const nextProgress = gsap.utils.clamp(0, 1, dragStartProgress - dragDistance / amount);
            projectTween.scrollTrigger.scroll(
              projectTween.scrollTrigger.start +
                nextProgress * (projectTween.scrollTrigger.end - projectTween.scrollTrigger.start),
            );
          },
          onRelease() {
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            gsap.set(dragProxy, { x: 0 });
            window.setTimeout(() => {
              projectWasDraggedRef.current = false;
            }, 0);
          },
        })[0];

        return () => {
          draggable.kill();
          projectTweenRef.current = null;
          document.body.style.cursor = '';
          document.body.style.userSelect = '';
        };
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

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedItem(key);
      window.clearTimeout(handleCopy.timeoutId);
      handleCopy.timeoutId = window.setTimeout(() => {
        setCopiedItem('');
      }, 1600);
    } catch {}
  };

  handleCopy.timeoutId ??= null;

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
    <div
      ref={shellRef}
      className={`app-shell relative min-h-screen overflow-clip select-none text-[var(--ink)] ${darkRain ? 'is-raining' : ''}`}
      onClick={handleShellClick}
    >
      <SplashScreen hidden={splashHidden} />
      <CloudBackground clouds={clouds} rainDrops={rainDrops} darkRain={darkRain} />
      <Header navigation={navigation} activeSection={activeSection} navTime={navTime} />
      <div
        className={`cloud-hint pointer-events-none fixed bottom-6 left-1/2 z-[15] rounded-full bg-[var(--terminal-bg)] px-5 py-2.5 font-['Space_Mono'] text-[11px] text-[rgba(255,255,255,0.76)] transition-opacity duration-[800ms] [-translate-x-1/2] ${
          showHint ? 'show opacity-100' : 'opacity-0'
        }`}
      >
        click the sky to make it rain
      </div>

      <main className="main-shell relative z-[1]">
        <HeroSection heroLines={heroLines} />
        <AboutSection />
        <SkillsSection skillGroups={skillGroups} />
        <ProjectsSection
          projects={projects}
          projectSectionRef={projectSectionRef}
          projectTrackRef={projectTrackRef}
          projectCardRefs={projectCardRefs}
          projectWasDraggedRef={projectWasDraggedRef}
        />
        <ContactSection
          socials={socials}
          contactItems={contactItems}
          handleCopy={handleCopy}
          copiedItem={copiedItem}
          form={form}
          setForm={setForm}
          mailtoHref={mailtoHref}
        />
      </main>

      <footer className="site-footer relative z-[1] px-6 pb-11 pt-8 text-center font-['Space_Mono'] text-[11px] text-[var(--ink-light)]">
        JeDev. © 2026 Jed Tenorio. All rights reserved.
      </footer>
    </div>
  );
}

export default App;

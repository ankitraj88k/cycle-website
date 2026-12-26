'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bike, MapPin, Menu, RotateCcw, X } from 'lucide-react';
import { store } from './store';

export function Header({ brand, links, directions }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const toggle = useRef(null);
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 24);
      const current = [...links].reverse().find(([, href]) => document.querySelector(href)?.getBoundingClientRect().top <= 130);
      setActive(current?.[1] ?? '#home');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [links]);
  useEffect(() => {
    function keydown(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, [open]);
  return <header className={scrolled || open ? 'header solid' : 'header'}>
    <div className="progress" />
    <div className="wrap header-inner">
      {brand}
      <button className="menu-toggle icon-button" type="button" ref={toggle} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} className={active === href ? 'active' : ''} aria-current={active === href ? 'location' : undefined} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <span className="mobile-directions">{directions}</span>
      </nav>
      <span className="header-directions">{directions}</span>
    </div>
  </header>;
}

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const hero = document.querySelector('.hero');
      const shift = gsap.quickTo('.hero-media', 'x', { duration: .7, ease: 'power3.out' });
      function move(event) {
        shift((.5 - event.clientX / hero.clientWidth) * 12);
      }
      function reset() { shift(0); }
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', reset);
      return () => {
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', reset);
      };
    });
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ prevent: node => node instanceof HTMLDialogElement });
      const update = time => lenis.raf(time * 1000);
      const onScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onScroll);
      gsap.ticker.add(update);

      function navigate(event) {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest?.('a[href^="#"]');
        if (!link || link.classList.contains('skip')) return;
        const hash = link.getAttribute('href');
        const section = document.getElementById(hash.slice(1));
        if (!section) return;
        event.preventDefault();
        if (location.hash !== hash) history.pushState(null, '', hash);
        lenis.scrollTo(section, { duration: 1.05 });
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
      }
      document.addEventListener('click', navigate);
      gsap.from('.hero-in', { opacity: 0, y: 24, duration: .7, stagger: .075, ease: 'power3.out', clearProps: 'opacity,transform' });
      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      gsap.to('.hero-media', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.story-image', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.story', scrub: true } });
      gsap.utils.toArray('[data-reveal]').forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        gsap.from(element, { opacity: 0, y: 30, duration: .78, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
      });
      return () => {
        document.removeEventListener('click', navigate);
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);
  return null;
}

export function HeroVideo({ src, poster }) {
  const [canPlay, setCanPlay] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setCanPlay(media.matches && !navigator.connection?.saveData);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return canPlay ? <video className="hero-video" src={src} poster={poster} autoPlay muted loop playsInline /> : null;
}

function ImageDialog({ dialog, item, trigger, onNavigate, collection }) {
  function dismiss() {
    trigger.current?.focus({ preventScroll: true });
    trigger.current = null;
  }
  function handleKey(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      onNavigate(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }
  return <dialog ref={dialog} className="lightbox" aria-label={collection ? 'Bicycle collection' : 'Gallery photo viewer'} onClose={dismiss} onKeyDown={handleKey} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
    {item && <div className="lightbox-card" aria-live="polite">
      <button className="icon-button lightbox-close" autoFocus type="button" aria-label="Close viewer" onClick={() => dialog.current.close()}><X /></button>
      <div className="lightbox-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 100vw, 900px" /></div>
      <div className="lightbox-caption">
        <div><h2>{item.title}</h2>{item.description && <p>{item.description}</p>}</div>
        <div className="lightbox-controls">
          <button className="icon-button" type="button" aria-label="Previous image" onClick={() => onNavigate(-1)}><ArrowLeft /></button>
          <button className="icon-button" type="button" aria-label="Next image" onClick={() => onNavigate(1)}><ArrowRight /></button>
        </div>
      </div>
      {collection && <a className="text-link lightbox-link" href="#contact" onClick={() => { trigger.current = null; dialog.current.close(); }}>Explore at the showroom <ArrowUpRight size={17} /></a>}
    </div>}
  </dialog>;
}

function PhotoGrid({ items, collection = false }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [index, setIndex] = useState(0);
  return <>
    <div className={collection ? 'collection-grid' : 'gallery-grid'}>
      {items.map((item, position) => <button className={collection ? 'cycle-card' : 'gallery-card'} type="button" key={item.title} data-reveal onClick={event => {
        trigger.current = event.currentTarget;
        setIndex(position);
        dialog.current.showModal();
      }} aria-label={'View ' + item.title.toLowerCase()}>
        <span className="card-image"><Image src={item.image} alt={item.alt} fill sizes={collection ? '(max-width: 550px) 92vw, (max-width: 900px) 48vw, 300px' : '(max-width: 690px) 92vw, 65vw'} /></span>
        <span className="card-label"><span><strong>{item.title}</strong>{collection && <small>{item.description}</small>}</span><span className="card-arrow"><ArrowUpRight size={19} /></span></span>
      </button>)}
    </div>
    <ImageDialog dialog={dialog} item={items[index]} collection={collection} trigger={trigger} onNavigate={step => setIndex(current => (current + step + items.length) % items.length)} />
  </>;
}

export function Collection(props) { return <PhotoGrid {...props} collection />; }
export function Gallery(props) { return <PhotoGrid {...props} />; }

export function MapPreview({ src }) {
  const [loaded, setLoaded] = useState(false);
  return <div className="map" data-reveal>
    {loaded ? <iframe title={'Google Maps preview for ' + store.name} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <>
      <div className="map-rings" aria-hidden="true"><i /><i /><i /><span><MapPin size={34} strokeWidth={1.7} /></span></div>
      <div className="map-caption"><span>Aurai, Muzaffarpur</span><button className="button outline" type="button" onClick={() => setLoaded(true)}>Load map <ArrowUpRight size={16} /></button></div>
    </>}
  </div>;
}

export function RideModel() {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState('idle');
  const host = useRef(null);
  const reset = useRef(null);
  const statusCopy = { idle: 'Rotate a bicycle model to explore the frame and wheels.', loading: 'Loading 3D bicycle…', ready: 'Drag the model, or use the left and right arrow keys to rotate.', unavailable: 'The 3D viewer is unavailable on this device.' };
  useEffect(() => {
    if (!mounted) return;
    let cancelled = false;
    let dispose;
    import('./bicycle').then(({ mountBicycle }) => {
      if (cancelled) return;
      dispose = mountBicycle(host.current, reset);
      setStatus('ready');
    }).catch(() => { if (!cancelled) setStatus('unavailable'); });
    return () => { cancelled = true; dispose?.(); };
  }, [mounted]);
  return <div className="ride-model" data-reveal>
    <div className="model-copy">
      <p className="eyebrow"><span />3D bicycle</p>
      <h3>See it from <em>every angle.</em></h3>
      <p role="status">{statusCopy[status]}</p>
      {status === 'idle' && <button type="button" className="button outline" onClick={() => { setStatus('loading'); setMounted(true); }}>Explore in 3D <ArrowRight size={17} /></button>}
      {status === 'ready' && <button type="button" className="button outline" onClick={() => reset.current?.()}>Reset view <RotateCcw size={15} /></button>}
    </div>
    <div className="model-visual">
      {status !== 'ready' && <Bike className="model-fallback" size={155} strokeWidth={.65} aria-hidden="true" />}
      <div className="model-host" ref={host} tabIndex={status === 'ready' ? 0 : undefined} aria-label={status === 'ready' ? '3D bicycle. Press arrow keys to rotate.' : undefined} />
    </div>
  </div>;
}

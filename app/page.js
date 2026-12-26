import Image from 'next/image';
import { ArrowDown, ArrowRight, ArrowUpRight, Bike, Compass, MapPin, Users } from 'lucide-react';
import { store, directions, nav, mapPreview } from './store';
import { Collection, Gallery, Header, MapPreview, Motion, RideModel, HeroVideo } from './interactive';

const features = [
  [Users, 'Cycles for every age', 'Explore bicycle varieties for children, teenagers, and adults.'],
  [Bike, 'Different bicycle varieties', 'Discover different styles and options at the store.'],
  [MapPin, 'A local bicycle store', 'Visit us at Bhairav Sthan, Aurai, Muzaffarpur.'],
  [Compass, 'Find your next ride', 'Explore the collection and choose a bicycle that suits your needs.'],
];

function Brand() {
  return <a className="brand" href="#home" aria-label={store.name + ' home'}>
    <span className="brand-icon"><Bike size={24} strokeWidth={2.1} /></span>
    <span>{store.name.split(' ')[0]}<small>{store.name.split(' ').slice(1).join(' ')}</small></span>
  </a>;
}

function Directions({ children = 'Get directions', className = '' }) {
  return <a className={'button primary ' + className} href={directions} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>;
}

export default function Page() {
  return <>
    <a className="skip" href="#cycles">Skip to collection</a>
    <Header brand={<Brand />} links={nav} directions={<Directions />} />
    <Motion />
    <main>
      <section id="home" className="hero">
        <div className="hero-media">
          <Image src={store.images.hero} alt="" fill preload sizes="(max-width: 590px) 820px, 100vw" className="hero-image" />
          {store.heroVideo && <HeroVideo src={store.heroVideo} poster={store.images.hero} />}
        </div>
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-in"><span />Your journey starts here</p>
            <h1><span className="hero-in">Find your ride.</span><span className="accent hero-in">Own your journey.</span></h1>
            <p className="hero-description hero-in">Explore an exciting range of new bicycles for every age and every adventure at Shivam Cycle Store.</p>
            <div className="actions hero-in">
              <a className="button primary" href="#cycles">Explore our collection <ArrowRight size={18} /></a>
              <a className="button outline" href="#contact"><MapPin size={17} /> Visit our store</a>
            </div>
          </div>
          <div className="hero-bottom">
            <a href="#cycles" className="scroll-link"><span><ArrowDown size={15} /></span> Scroll to explore</a>
            <span className="hero-place"><MapPin size={15} /> Aurai, Muzaffarpur · Bihar</span>
          </div>
        </div>
      </section>

      <section id="cycles" className="section collection">
        <div className="wrap">
          <div className="section-intro" data-reveal>
            <div><p className="eyebrow"><span />Our collection</p><h2>The perfect ride<br />for <em>everyone.</em></h2></div>
            <p>From your first bicycle to your everyday ride, explore cycles designed for different ages, needs, and riding styles.</p>
          </div>
          <Collection items={store.collections} />
        </div>
      </section>

      <section id="about" className="story">
        <Image src={store.images.story} alt="" fill sizes="100vw" className="story-image" />
        <div className="story-shade" />
        <div className="wrap story-content" data-reveal>
          <p className="eyebrow"><span />About Shivam Cycle Store</p>
          <h2>More than a cycle.<br /><em>It’s the start of<br />an adventure.</em></h2>
          <p>Every ride begins with the right bicycle. Discover new possibilities with the variety of cycles available at Shivam Cycle Store.</p>
          <a className="text-link" href="#contact">Visit our showroom <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section reasons" aria-labelledby="reasons-title">
        <div className="wrap">
          <div className="section-intro" data-reveal>
            <div><p className="eyebrow"><span />Your local cycle store in Aurai</p><h2 id="reasons-title">Why visit <em>Shivam?</em></h2></div>
          </div>
          <div className="features">
            {features.map(([Icon, title, description]) => <article key={title} data-reveal><Icon size={27} strokeWidth={1.6} /><h3>{title}</h3><p>{description}</p></article>)}
          </div>
          <RideModel />
        </div>
      </section>

      <section id="gallery" className="section gallery">
        <div className="wrap">
          <div className="section-intro" data-reveal>
            <div><p className="eyebrow"><span />Gallery</p><h2>Life on <em>two wheels.</em></h2></div>
            <p>From the trail to the smallest details. Select a photo to get a closer look.</p>
          </div>
          <Gallery items={store.gallery} />
        </div>
      </section>

      <section id="contact" className="section location">
        <div className="wrap location-grid">
          <div data-reveal>
            <p className="eyebrow"><span />Visit our store</p>
            <h2>Your next ride<br />is closer <em>than<br />you think.</em></h2>
            <div className="address"><span><MapPin size={23} /></span><div><strong>{store.name}</strong><address>{store.displayAddress}</address></div></div>
            <div className="actions">
              <Directions />
              {store.phone && <a className="button outline" href={'tel:' + store.phone}>Call the store</a>}
              {store.whatsapp && <a className="button outline" href={'https://wa.me/' + store.whatsapp.replace(/\D/g, '')}>WhatsApp</a>}
            </div>
          </div>
          <MapPreview src={mapPreview} />
        </div>
      </section>

      <section className="closing">
        <Image src={store.images.closing} alt="" fill sizes="100vw" />
        <div className="closing-shade" />
        <div className="wrap closing-content" data-reveal>
          <h2>Your next adventure<br /><em>starts here.</em></h2>
          <p>Visit Shivam Cycle Store and discover a bicycle that matches your journey.</p>
          <Directions>Find us on maps</Directions>
        </div>
      </section>
    </main>
    <footer>
      <div className="wrap footer-grid">
        <div><Brand /><p>New cycles. Different varieties.<br />Every age. Every journey.</p></div>
        <div><h2>Explore</h2><div className="footer-links">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div></div>
        <div><h2>Find the showroom</h2><address>{store.displayAddress}</address><a className="text-link" href={directions} target="_blank" rel="noopener noreferrer">Google Maps directions <ArrowUpRight size={15} /></a></div>
      </div>
      <div className="wrap footer-end"><span>© 2026 {store.name}. All Rights Reserved.</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></div>
    </footer>
  </>;
}

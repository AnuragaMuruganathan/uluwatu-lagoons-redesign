import { ResponsiveImage } from "@/components/responsive-image";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { VillaSelector } from "@/components/villa-selector";
import { bookingUrl, whatsappUrl } from "@/data/villas";
import Image from "next/image";

const footerLinks = [
  ["Stay", "stay"],
  ["Villas", "villas"],
  ["Bungalows", "bungalows"],
  ["Retreat & Café", "retreat"],
  ["Contact", "contact"],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="start" aria-labelledby="hero-title">
          <div className="hero-media">
            <ResponsiveImage
              name="hero"
              alt="Lagoon pool and private villas at Uluwatu Lagoons"
              width={1600}
              height={768}
              sizes="100vw"
              priority
              hero
            />
          </div>
          <div className="hero-scrim" />
          <div className="hero-content">
            <h1 id="hero-title"><span>Uluwatu</span><span>Lagoons</span></h1>
            <div className="hero-meta">
              <p>Private pool villas and a tropical wellbeing retreat in Uluwatu, Bali.</p>
              <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay</a>
            </div>
          </div>
        </section>

        <section className="frame intro" id="stay" aria-labelledby="stay-title">
          <div className="intro-media">
            <ResponsiveImage
              name="intro"
              alt="Private pool framed by the arches of Uluwatu Lagoons"
              width={1200}
              height={1440}
              sizes="(max-width: 900px) 100vw, 42vw"
            />
          </div>
          <Reveal className="intro-copy">
            <h2 id="stay-title">Made for slowing down</h2>
            <p className="intro-lead">A secluded stay in Pecatu, close to Uluwatu’s beaches, surf and vibrant cafés.</p>
            <a className="text-link" href="#villas">Find your space <span aria-hidden="true">→</span></a>
            <div className="stay-list">
              <div><h3>Private villas</h3><p>Space, comfort and your own pool.</p></div>
              <div><h3>Tropical bungalows</h3><p>Six intimate one-bedroom hideaways.</p></div>
              <div><h3>Wellbeing & café</h3><p>Pool, sauna and nourishing food.</p></div>
            </div>
          </Reveal>
        </section>

        <section className="frame villas-section" id="villas" aria-labelledby="villas-title">
          <Reveal className="section-heading villas-heading">
            <h2 id="villas-title">Choose your private villa</h2>
            <p>Distinctive spaces for quiet escapes, family holidays and time with friends.</p>
          </Reveal>
          <VillaSelector />
        </section>

        <section className="frame bungalows" id="bungalows" aria-labelledby="bungalows-title">
          <Reveal className="bungalow-copy">
            <h2 id="bungalows-title">Bungalows by the lagoon</h2>
            <p>Six first-floor rooms open to a private balcony with views across the tropical pool.</p>
            <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">Ask about a bungalow</a>
            <div className="amenity-list">
              <span>Air conditioning</span><span>Ensuite bathroom</span>
              <span>Private balcony</span><span>Mini-fridge & kettle</span>
              <span>Complimentary Wi-Fi</span><span>Tea, coffee & water</span>
            </div>
          </Reveal>
          <div className="bungalow-media">
            <div className="bungalow-main-image">
              <ResponsiveImage name="bungalow" alt="Bungalow suite opening onto the lagoon pool" width={1200} height={800} sizes="(max-width: 900px) 65vw, 36vw" />
            </div>
            <div className="bungalow-side-images">
              <ResponsiveImage name="bungalow-room" alt="Bright bungalow bedroom with tropical textiles" width={1200} height={800} sizes="(max-width: 900px) 35vw, 22vw" />
              <ResponsiveImage name="pool" alt="Palm-framed lagoon pool at the retreat" width={1200} height={800} sizes="(max-width: 900px) 35vw, 22vw" />
            </div>
          </div>
        </section>

        <section className="frame retreat" id="retreat" aria-labelledby="retreat-title">
          <Reveal className="section-heading retreat-heading">
            <h2 id="retreat-title">Retreat, restore, refuel</h2>
            <p>Wellbeing facilities and the Atrium Coffee Shop sit at the heart of your stay.</p>
          </Reveal>
          <div className="retreat-grid">
            <Reveal className="retreat-item retreat-item-wide">
              <div className="retreat-image"><ResponsiveImage name="cafe" alt="The Atrium Coffee Shop with its stained-glass canopy" width={1200} height={800} sizes="(max-width: 900px) 100vw, 42vw" /></div>
              <h3>The Atrium Coffee Shop</h3>
              <p>Coffee, elixirs, smoothies and Balinese-inspired snacks.</p>
            </Reveal>
            <Reveal className="retreat-item" delay={0.08}>
              <div className="retreat-image"><ResponsiveImage name="retreat" alt="Lush tropical wellbeing area beneath the atrium" width={1200} height={800} sizes="(max-width: 900px) 100vw, 30vw" /></div>
              <h3>Wellbeing Area</h3>
              <p>Pool, sauna and hot and cold plunges for retreat guests.</p>
            </Reveal>
            <Reveal className="retreat-item" delay={0.16}>
              <div className="retreat-image"><ResponsiveImage name="atrium" alt="Relaxed poolside seating at Uluwatu Lagoons" width={1200} height={800} sizes="(max-width: 900px) 100vw, 30vw" /></div>
              <h3>Atrium Dome</h3>
              <p>A flexible bar and gathering space for workshops and events.</p>
            </Reveal>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner">
            <Reveal className="contact-top">
              <h2 id="contact-title"><span>Your Uluwatu stay</span><span>starts here</span></h2>
            </Reveal>
            <Reveal className="contact-email-wrap" delay={0.06}>
              <a className="contact-email" href="mailto:hello@uluwatulagoons.com"><span>hello@</span><span>uluwatulagoons.com</span></a>
            </Reveal>
            <Reveal className="contact-bottom" delay={0.12}>
              <div><h3>Find us</h3><address>Jl. Raya Uluwatu Pecatu<br />Kuta Selatan, Badung<br />Bali 80361</address></div>
              <div className="contact-talk"><h3>Talk to us</h3><a href="tel:+6282145505514">+62 821 4550 5514</a><a href="https://www.instagram.com/uluwatu_lagoons/" target="_blank" rel="noreferrer">Instagram</a></div>
              <div className="contact-actions"><a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">Chat on WhatsApp</a><a className="text-link light-link" href={bookingUrl} target="_blank" rel="noreferrer">Book directly <span aria-hidden="true">→</span></a></div>
            </Reveal>
          </div>
          <div className="contact-media">
            <ResponsiveImage name="intro" alt="Private lagoon and villa terrace at Uluwatu Lagoons" width={1200} height={1440} sizes="(max-width: 900px) 100vw, 34vw" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#start" aria-label="Back to the top">
            <Image src="/images/logo.png" width={400} height={400} alt="" unoptimized />
            <span className="footer-brand-text">Uluwatu Lagoons<small>Retreat & Villas</small></span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <a className="footer-social" href="https://www.instagram.com/uluwatu_lagoons/" target="_blank" rel="noreferrer">Follow on Instagram <span aria-hidden="true">↗</span></a>
        </div>
        <div className="footer-legal"><span>© Uluwatu Lagoons Retreat & Villas</span><a href="#start">Back to top ↑</a></div>
      </footer>
    </>
  );
}


import { Link } from 'react-router-dom';
import Page from '../components/Page.jsx';
import Carousel from '../components/Carousel.jsx';
import Reveal from '../components/Reveal.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import Testimonials from '../components/Testimonials.jsx';

import { gallery, services, reasons } from '../data/content.js';

export default function Home() {
  return (
    <Page
      title="Wedding Photography & Event Management"
      desc="Cinematic Indian wedding photography, videography and event management."
    >

      {/* HERO VIDEO BACKGROUND */}
      <section className="hero hero-video">

        <video
          className="hero-bg-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={gallery[0]?.src}
        >
          <source
            src={`${import.meta.env.BASE_URL}image/Home.mp4`}
            type="video/mp4"
          />
          Your browser does not support HTML video.
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Capturing Your Most Beautiful Moments.</h1>

          <p>
            We preserve the laughter, the ritual and the quiet glances,
            so you can return to your day for the rest of your life.
          </p>

          <div className="row">
            <Link className="btn" to="/gallery">
              Explore our work
            </Link>

            <Link className="btn ghost" to="/contact">
              Book your event
            </Link>
          </div>
        </div>

      </section>

      {/* CAROUSEL */}
      <section className="sec">
        <Carousel items={gallery.slice(0, 9)} />
        <p className="badge">
          Now booking the 2027 wedding season
        </p>
      </section>

      {/* ABOUT */}
      <section className="sec split">

        <Reveal>
          <img
            className="round"
            src={gallery[5]?.src}
            alt="Couple at golden hour"
            loading="lazy"
          />
        </Reveal>

        <Reveal>
          <h2>Stories told with patience and light</h2>

          <p>
            Aurelia Studio is a team of photographers, filmmakers
            and planners. We work quietly, stay close to the family,
            and deliver work that feels like your day.
          </p>

          <Link className="btn" to="/about">
            Discover more
          </Link>
        </Reveal>

      </section>

      {/* SERVICES */}
      <section className="sec">
        <h2>Our services</h2>

        <div className="grid3">
          {services.slice(0, 7).map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>
      </section>

      {/* FEATURED GALLERY */}
      <section className="sec">
        <h2>Featured gallery</h2>

        <div className="masonry">
          {gallery.slice(0, 8).map((g) => (
            <img
              key={g.id}
              className={g.tall ? 'tall' : ''}
              src={g.src}
              alt={g.title}
              loading="lazy"
            />
          ))}
        </div>

        <div className="center">
          <Link className="btn" to="/gallery">
            View all gallery
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="sec dark">
        <h2>Why couples choose us</h2>

        <div className="grid4">
          {reasons.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec">
        <h2>Kind words</h2>
        <Testimonials />
      </section>

      {/* FINAL BOOKING SECTION */}
      <section className="cta">
        <h2>
          Let's make your special day unforgettable.
        </h2>

        <Link className="btn" to="/contact">
          Contact us
        </Link>
      </section>

    </Page>
  );
}

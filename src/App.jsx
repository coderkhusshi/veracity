// src/App.jsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";


/**
 * App.jsx - main homepage
 * Contains: Hero, About preview, Mission preview, Services teaser, Visual Journey preview, Blog teaser, Contact form.
 * Carousel is implemented using a simple JS inside an effect (responsive slide width).
 */

export default function App() {
  const trackRef = useRef(null);

  useEffect(() => {
    // Simple responsive carousel: allow dragging on track
    const track = trackRef.current;
    if (!track) return;
    let isDown = false, startX, scrollLeft;
    function start(e) {
      isDown = true;
      track.classList.add('active');
      startX = e.pageX || e.touches?.[0]?.pageX;
      scrollLeft = track.scrollLeft;
    }
    function stop() {
      isDown = false;
      track.classList.remove('active');
    }
    function move(e) {
      if (!isDown) return;
      const x = e.pageX || e.touches?.[0]?.pageX;
      const walk = (x - startX) * 1; //scroll-fast
      track.scrollLeft = scrollLeft - walk;
    }

    track.addEventListener('mousedown', start);
    track.addEventListener('touchstart', start);
    track.addEventListener('mousemove', move);
    track.addEventListener('touchmove', move);
    track.addEventListener('mouseup', stop);
    track.addEventListener('mouseleave', stop);
    track.addEventListener('touchend', stop);

    return () => {
      track.removeEventListener('mousedown', start);
      track.removeEventListener('touchstart', start);
      track.removeEventListener('mousemove', move);
      track.removeEventListener('touchmove', move);
      track.removeEventListener('mouseup', stop);
      track.removeEventListener('mouseleave', stop);
      track.removeEventListener('touchend', stop);
    };
  }, []);

  return (
    <div>
      <Helmet>
  <title>Veracity Infratech LLP — Tensile & Polycarbonate Structures</title>
  <meta
    name="description"
    content="Veracity Infratech LLP specializes in tensile fabric & polycarbonate architecture: car parking sheds, skylights, gazebos, and large-span roofing across India."
  />
  <meta
    name="keywords"
    content="Tensile structures, Polycarbonate roofing, Gazebos, Car parking shades, Skylights, Veracity Infratech India"
  />
  <script type="application/ld+json">{`
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Veracity Infratech LLP",
    "image": "/Images/logo.jpg",
    "url": "https://www.veracityinfratech.com",
    "telephone": "+91-9372005599",
    "email": "veracitytensile@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "402 B Wing, Sai Sankalp CHS, 7 Bungalow, Versova, Andheri (W)",
      "addressLocality": "Mumbai",
      "addressRegion": "MH",
      "postalCode": "400061",
      "addressCountry": "IN"
    },
    "openingHours": "Mo-Sa 09:00-18:00",
    "priceRange": "$$"
  }
  `}</script>
</Helmet>

      {/* HERO */}
      <section className="hero text-center">
        <div className="container">
          <h1 className="mb-3">Modern Tensile & Polycarbonate Structures — Built on Engineering Strength & Designing Elegance</h1>
          <p className="lead mb-4">At Veracity Infratech LLP, we specialize in designing and building modern tensile fabric and polycarbonate structures that blend strength, style, and sustainability. From car parking sheds to skylights and large-span roofing — engineered for Indian conditions.</p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/services" className="btn btn-gold me-2">See What We Do</Link>
            <Link to="/visual-journey" className="btn btn-outline-navy">Visual Journey</Link>

          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
       <section className="section bg-soft" data-aos="fade-up">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6" data-aos="fade-right">
              <img src="/Images/innovativefabricarchitecturemembranestructuresc.png" alt="Veracity projects" className="img-fluid card-custom" />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="section-title">Explore Veracity Infratech</h2>
              <p>
                At Veracity Infratech LLP we craft modern tensile fabric and polycarbonate structures that are engineered for strength, built for longevity and designed to elevate spaces.
                Our expertise spans design engineering, structural steel fabrication, hot-dip galvanization, membrane pre-tensioning and full turnkey installation.
              </p>

              <p>
                <strong>What sets us apart:</strong>
                <ul>
                  <li><strong>Engineering-first approach:</strong> Designs comply with IS codes (IS 875, IS 800) and local site parameters.</li>
                  <li><strong>Premium materials:</strong> Serge Ferrari & Mehler membranes, PVDF/PVC finishes, multiwall polycarbonate systems (SUNGLAZE®, SUNPAL®, SUNLITE®).</li>
                  <li><strong>End-to-end delivery:</strong> Concept | 3D form-finding | Fabrication | HDG coating | Site erection | After-sales support.</li>
                  <li><strong>Scalable solutions:</strong> From residential awnings to stadium roofs and industrial skylights.</li>
                </ul>
              </p>

              <p>
                We work with architects, developers and owners to translate vision into low-maintenance, durable and visually striking structures — whether it’s a luxury gazebo for a villa or a large-span tensile roof for a public plaza.
              </p>

              <div className="mt-3">
                <Link to="/about" className="btn btn-gold me-2">Learn More</Link>
                <Link to="/services" className="btn btn-outline-navy">Explore Products</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION PREVIEW */}
      <section className="section" style={{background:'#f9fafb'}}>
        <div className="container text-center">
          <h2 className="section-title">Our Mission</h2>
          <p className="mx-auto" style={{maxWidth:880}}>  To create enduring tensile and polycarbonate architecture that marries structural integrity with refined aesthetics — delivering safe, sustainable, and iconic spaces. We believe in precision engineering, material excellence and design clarity that improves lives and elevates property value.
          Our mission is to create world-class tensile and polycarbonate structures that are both visually captivating and engineered to last.</p>
          <Link to="/mission" className="btn btn-outline-navy mt-3">Full Mission</Link>
        </div>
      </section>

      {/* SERVICES PREVIEW (see what we do) */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">See What We Do</h2>
          <p className="text-center mb-4 text-muted">A selection of our core products and solutions. Click any card to view detailed specs and download catalogues.</p>

          <div className="row g-4">
            {/* Cards: We'll show a few teaser cards; details are in Services page */}
            <div className="col-sm-6 col-lg-4">
              <div className="card card-custom p-4 h-100">
                <img src="/Images/awning-sample.jpg" alt="Waterproof Retractable Awnings" className="img-fluid rounded mb-3" />
                <h5>Waterproof Retractable Awnings</h5>
                <p className="text-muted small">Premium shading for balconies, cafés, hotels. Motorized or manual; optional sensors & LED lighting.</p>
                <Link to="/services/waterproof-retractable-awning" className="btn btn-gold mt-auto">View Product</Link>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="card card-custom p-4 h-100">
                <img src="/Images/tensileshadesolutionsforcarparking.png" alt="Car Parking Shade" className="img-fluid rounded mb-3" />
                <h5>Car Parking Tensile Shade Solutions</h5>
                <p className="text-muted small">Modular bays, hot-dip galvanized frames, PVDF/PVDF-coated fabrics, solar integration options.</p>
                <Link to="/services/car-parking-tensile-shade" className="btn btn-gold mt-auto">View Product</Link>
              </div>
            </div>

            <div className="col-sm-6 col-lg-4">
              <div className="card card-custom p-4 h-100">
                <img src="/Images/eleganttensilegazebodesigns.png" alt="Gazebo Tensile Structure" className="img-fluid rounded mb-3" />
                <h5>Gazebo Tensile Structure</h5>
                <p className="text-muted small">Elegant gazebo solutions for resorts, villas and poolside lounges. Multiple forms and finishes.</p>
                <Link to="/services/gazebo-tensile-structure" className="btn btn-gold mt-auto">View Product</Link>
              </div>
            </div>

            {/* Add more teaser cards — all product detail pages exist */}
          </div>

          <div className="text-center mt-4">
            <Link to="/services" className="btn btn-outline-navy">All Products & Solutions</Link>
          </div>
        </div>
      </section>

      {/* VISUAL JOURNEY PREVIEW (carousel / track scroll) */}
       <section className="section" data-aos="fade-up">
        <div className="container">
          <h2 className="section-title text-center">Visual Journey</h2>
          <p className="text-muted text-center">Gallery of our projects — stadiums, canopies, gazebos, car parks, and bespoke installations.</p>

          <div className="carousel-track mt-3" data-aos="fade-up" data-aos-delay="50">
            <div className="carousel-slide"><img src="/Images/awningscanopies.png" alt="" className="img-fluid rounded" /></div>
            <div className="carousel-slide"><img src="/Images/customexteriorshadestructures.png" alt="" className="img-fluid rounded" /></div>
            <div className="carousel-slide"><img src="/Images/eleganttensilegazebodesigns.png" alt="" className="img-fluid rounded" /></div>
            <div className="carousel-slide"><img src="/Images/tensileshadesolutionsforcarparking.png" alt="" className="img-fluid rounded" /></div>
            <div className="carousel-slide"><img src="/Images/walkwaycoversskylights.png" alt="" className="img-fluid rounded" /></div>
          </div>

          <div className="text-center mt-3"><Link to="/visual-journey" className="btn btn-gold">Explore Full Gallery</Link></div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section bg-soft" data-aos="fade-up">
        <div className="container">
          <h2 className="section-title text-center">Insights & Guides</h2>
          <p className="text-center text-muted">Technical notes, buyer's guides and case-studies for architects, developers and owners.</p>

          <div className="row g-4 mt-3">
            <div className="col-md-6" data-aos="fade-up">
              <div className="card p-3 blog-card">
                <h5>Tensile Gazebos & Outdoor Furniture for Villas</h5>
                <p className="small text-muted">Design considerations, material choices and maintenance for hill-station villas.</p>
                <Link to="/blog" className="small">Read more →</Link>
              </div>
            </div>

            <div className="col-md-6" data-aos="fade-up">
              <div className="card p-3 blog-card">
                <h5>Tensile vs Polycarbonate — Which to Choose?</h5>
                <p className="small text-muted">Comparison: light transmission, insulation, cost and aesthetics.</p>
                <Link to="/blog" className="small">Read more →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section" style={{background:'#071a2e', color:'#fff'}}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <h3>Let’s Connect</h3>
              <p>Plan a project or request a catalogue. Email us at <a href="mailto:veracitytensile@gmail.com" style={{color:'#f6c84c'}}>veracitytensile@gmail.com</a> or call +91-9372005599.</p>
              <ul>
                <li>Reg Off: 402 B Wing, Sai Sankalp CHS, Versova, Andheri (W), Mumbai</li>
                <li>Pan-India services: design → fabrication → installation</li>
              </ul>
              <div className="mt-3">
                <a href="mailto:veracitytensile@gmail.com" className="btn btn-gold me-2">Email Us</a>
                <a href="tel:+919372005599" className="btn btn-outline-navy">Call Now</a>
              </div>
            </div>

            <div className="col-md-6">
              <div className="bg-white p-4 rounded-3">
                <h5>Send a Message</h5>
                <form action="https://formsubmit.co/veracitytensile@gmail.com" method="POST">
                  <div className="mb-2">
                    <input className="input" type="text" name="Name" placeholder="Your name" required />
                  </div>
                  <div className="mb-2">
                    <input className="input" type="email" name="Email" placeholder="Email" required />
                  </div>
                  <div className="mb-2">
                    <input className="input" type="text" name="Company" placeholder="Company (optional)" />
                  </div>
                  <div className="mb-2">
                    <textarea className="input" name="Message" rows="4" placeholder="Tell us about your project" required />
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-gold">Send Message</button>
                    <button type="reset" className="btn btn-outline-navy">Reset</button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

// src/pages/Contact.jsx
import confetti from "canvas-confetti";
import { Player } from "@lottiefiles/react-lottie-player";

import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

export default function Contact(){
  const [sent, setSent] = useState(false);

 function handleSubmit(e){
  e.preventDefault();
  confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
  setTimeout(()=> setSent(true), 700);
}


  return (
    <section className="section">
      <Helmet>
        <title>Contact — Veracity Infratech</title>
        <meta name="description" content="Contact Veracity Infratech for quotes, catalogues and project consultations. Email: veracitytensile@gmail.com" />
      </Helmet>

      <div className="container">
        <h1 className="section-title">Let’s Connect</h1>
        <p className="text-muted">Questions, catalogs, consultations — we’re here to help. Email: <a href="mailto:veracitytensile@gmail.com">veracitytensile@gmail.com</a></p>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-custom p-3">
              <h5>Contact Details</h5>
              <p><strong>Phone:</strong> +91-9372005599</p>
              <p><strong>Email:</strong> <a href="mailto:veracitytensile@gmail.com">veracitytensile@gmail.com</a></p>
              <p><strong>Address:</strong><br/>402 B Wing, Sai Sankalp CHS, 7 Bungalow, Versova, Andheri (W), Mumbai 400061</p>
            </div>
          </div>

          <div className="col-md-6">
            {!sent ? (
              <form action="https://formsubmit.co/veracitytensile@gmail.com" method="POST" onSubmit={handleSubmit} className="form-glass">
                <div className="field">
                  <input type="text" name="Name" placeholder=" " required />
                  <label>Full name</label>
                </div>
                <div className="field">
                  <input type="email" name="Email" placeholder=" " required />
                  <label>Email address</label>
                </div>
                <div className="field">
                  <input type="text" name="Company" placeholder=" " />
                  <label>Company (optional)</label>
                </div>
                <div className="field">
                  <textarea name="Message" placeholder=" " rows="5" required></textarea>
                  <label>Tell us about your project</label>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-gold">Send Message</button>
                  <button type="reset" className="btn btn-outline-navy">Reset</button>
                </div>
              </form>
            ) : (
            <div className="success-burst card-custom p-3 text-center">
  <Player
    autoplay
    loop={false}
    src="https://assets8.lottiefiles.com/packages/lf20_jbrw3hcz.json"
    style={{ height: 100, width: 100, margin: "0 auto" }}
  />
  <h5 className="mt-2">Message Sent Successfully!</h5>
  <p className="text-muted small">Our team will reach out within 24 hours.</p>
</div>

            )}
          </div>
        </div>

      </div>
    </section>
  )
}

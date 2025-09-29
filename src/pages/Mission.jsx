// src/pages/Mission.jsx
import React from "react";
import { Helmet } from "react-helmet-async";

export default function Mission(){
  return (
    <section className="section">
      <Helmet>
        <title>Our Mission — Veracity Infratech</title>
        <meta name="description" content="Our mission at Veracity Infratech is to deliver elegant tensile and polycarbonate structures combining design excellence with engineering strength." />
      </Helmet>

      <div className="container">
        <h1 className="section-title">Our Mission</h1>

        <p>
         Our mission is to create world-class tensile and polycarbonate structures that are both visually captivating and engineered to last. We focus on safety, sustainability, and long-term client value — delivering projects that are beautifully designed and technically robust.
        </p>

        <div className="row mt-4">
          <div className="col-md-4">
            <h5>Safe by Design</h5>
            <p>Every structure follows rigorous structural analysis, material testing and code compliance to ensure safety and longevity.</p>
          </div>
          <div className="col-md-4">
            <h5>Beautiful by Intent</h5>
            <p>We pursue visual clarity — surfaces and forms that enhance space, daylight and human comfort.</p>
          </div>
          <div className="col-md-4">
            <h5>Sustainable by Choice</h5>
            <p>Lightweight membranes and high-performance polycarbonate panels reduce embodied steel, permit natural lighting and improve energy efficiency.</p>
          </div>
        </div>

        <h4 className="mt-4">How we deliver value</h4>
        <ul>
          <li>Collaborative design sprints with architects and clients</li>
          <li>Detailed shop drawings and 3D visualizations</li>
          <li>Quality fabrication, HDG coatings and factory checks</li>
          <li>Skilled on-site installation and precise tensioning</li>
          <li>Ongoing maintenance recommendations and warranty</li>
        </ul>

        <h4 className="mt-4">Our promise</h4>
        <p>
          We will bring craft, technical excellence and accountable delivery — so your tensile and polycarbonate projects perform beautifully for decades.
        </p>
      </div>
    </section>
  )
}

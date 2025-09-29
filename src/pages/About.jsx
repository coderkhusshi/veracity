// src/pages/About.jsx
import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

<motion.section
  className="section"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.5 }}
>
  {/* page content */}
</motion.section>


export default function About(){
  return (
    <section className="section">
      <Helmet>
        <title>About Veracity Infratech — Explore Veracity Infratech</title>
        <meta name="description" content="Veracity Infratech LLP — Company profile, expertise in Serge Ferrari & Mehler fabrics, polycarbonate systems and turnkey tensile solutions." />
      </Helmet>

      <div className="container">
        <h1 className="section-title">Explore Veracity Infratech</h1>

        <p>
          <strong>Veracity Infratech LLP</strong> is a specialist engineering and fabrication company delivering modern tensile fabric and polycarbonate structures across India. Our portfolio spans residential, hospitality, commercial and public infrastructure projects — including car parking sheds, walkway covers, skylights, tensile stadium roofing, resort tents and bespoke architectural canopies.
        </p>

        <h4 className="mt-4">Our Expertise</h4>
        <p>
          We integrate structural engineering, membrane form-finding, premium membranes (Serge Ferrari & Mehler), polycarbonate systems (SUNGLAZE®, SUNPAL®, SUNLITE®), and hot-dip galvanization to create strong, durable, and visually elegant structures.
        </p>

        <div className="row mt-4">
          <div className="col-md-6">
            <h5>Design & Engineering</h5>
            <p>CAD-based design, 3D form-finding, wind & snow loading analysis (IS 875), structural steel detailing and finite-element tensioning simulations ensure functional elegance and safety.</p>
          </div>
          <div className="col-md-6">
            <h5>Fabrication & Coating</h5>
            <p>In-house fabrication of steel frames (IS 2062), CHS/RHS/SHS sections, HDG coating for corrosion resistance, powder coating in RAL shades, and precision membrane cutting & welding.</p>
          </div>
        </div>

        <h4 className="mt-4">Products & Services</h4>
        <ul>
          <li>Tensile Structures & Stadium Roofing</li>
          <li>Retractable & Fixed Awnings</li>
          <li>Car Parking Tensile Shades & Walkway Covers</li>
          <li>Gazebos, Pergolas & Resort Tents</li>
          <li>Polycarbonate Roofing & Skylights</li>
          <li>Premium Outdoor Furniture & Event Tents</li>
        </ul>

        <h4 className="mt-4">Why Clients Choose Us</h4>
        <ol>
          <li><strong>Material Quality:</strong> We supply authentic Serge Ferrari & Mehler fabrics for long life.</li>
          <li><strong>Code-compliant:</strong> Designs to IS codes and project-specific loading scenarios.</li>
          <li><strong>Turnkey Delivery:</strong> Project management from concept to site handover.</li>
          <li><strong>After Sales Support:</strong> Maintenance schedules, inspections and warranty support.</li>
        </ol>

        <h4 className="mt-4">Ready to collaborate?</h4>
        <p>We partner with architects, contractors and developers. Share your plan and we’ll provide concept drawings, budgetary estimates and sample catalogues.</p>
      </div>
    </section>
  )
}

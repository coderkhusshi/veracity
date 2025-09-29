

import React, { useState } from "react";
import images from "../data/galleryImages.json";

export default function VisualJourney() {
  const [modalOpen, setModalOpen] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="section-title">Visual Journey</h1>
        <p className="text-muted">A gallery of completed projects — click any image to view larger.</p>

        <div className="row g-3 mt-3">
          {images.map((img,i)=>(
            <div className="col-6 col-md-3" key={i}>
              <img
                src={img}
                alt={`Gallery ${i}`}
                className="img-fluid gallery-thumb rounded"
                onClick={() => { setActive(i); setModalOpen(true); }}
                style={{height:180,objectFit:'cover',width:'100%'}}
              />
            </div>
          ))}
        </div>

        {/* Modal */}
        {modalOpen && (
          <div className="modal show d-block" tabIndex="-1" role="dialog" style={{background:'rgba(0,0,0,0.6)'}}>
            <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
              <div className="modal-content bg-transparent border-0">
                <div className="modal-body p-0">
                  <img src={images[active]} alt="big" className="img-fluid w-100 rounded" />
                </div>
                <div className="modal-footer justify-content-between border-0">
                  <button className="btn btn-outline-navy" onClick={() => setModalOpen(false)}>Close</button>
                  <div>
                    <button className="btn btn-outline-navy me-2" onClick={() => setActive((a)=> Math.max(0, a-1))}>Prev</button>
                    <button className="btn btn-outline-navy" onClick={() => setActive((a)=> Math.min(images.length-1, a+1))}>Next</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

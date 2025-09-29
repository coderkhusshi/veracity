
// import React from "react";
// import blog from "../data/blogData.json";
// import faq from "../data/faqData.json";

// export default function BlogAndFAQ() {
//   return (
//     <section className="section">
//       <div className="container">
//         <h1 className="section-title">Blog & FAQ</h1>

//         <div className="row">
//           <div className="col-lg-8">
//             {blog.map((b) => (
//               <article key={b.id} className="mb-4">
//                 <h3>{b.title}</h3>
//                 <p className="text-muted small">Published on {b.date}</p>
//                 <div className="prose" style={{whiteSpace:'pre-line'}}>{b.content}</div>
//               </article>
//             ))}
//           </div>

//           <div className="col-lg-4">
//             <h4>Frequently Asked Questions</h4>
//             <div>
//               {faq.map((f,i) => (
//                 <div key={i} className="mb-3">
//                   <strong>{f.q}</strong>
//                   <p className="mb-0">{f.a}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }


// src/pages/BlogAndFAQ.jsx
import React from "react";
import blog from "../data/blogData.json";
import faq from "../data/faqData.json";
import { Helmet } from "react-helmet-async";

export default function BlogAndFAQ(){
  return (
    <section className="section">
      <Helmet>
        <title>Blog & FAQ — Veracity Infratech</title>
        <meta name="description" content="Blog: guides and case studies. FAQ: common questions about tensile structures, polycarbonate systems and maintenance." />
      
         {blog.map(b => (
  <script key={b.id} type="application/ld+json">{`
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "${b.title}",
    "datePublished": "${b.date}",
    "author": { "@type": "Organization", "name": "Veracity Infratech LLP" },
    "publisher": { "@type": "Organization", "name": "Veracity Infratech LLP" },
    "articleBody": "${b.content.substring(0,160)}..."
  }
  `}</script>
))}

      </Helmet>

      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <h1 className="section-title">Blog</h1>

            {blog.map(b => (
              <article key={b.id} className="mb-4 card-custom p-3">
                <h4>{b.title}</h4>
                <div className="text-muted small mb-2">{b.date}</div>
                <div style={{whiteSpace:'pre-line'}}>{b.content}</div>
              </article>
            ))}
          </div>

          <div className="col-lg-4">
            <h3 className="section-title">Frequently Asked Questions</h3>
            <div className="accordion" id="faqAcc">
              {faq.map((f,i) => (
                <div className="accordion-item" key={i}>
                  <h2 className="accordion-header" id={`h${i}`}>
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#c${i}`} aria-expanded="false" aria-controls={`c${i}`}>
                      {f.q}
                    </button>
                  </h2>
                  <div id={`c${i}`} className="accordion-collapse collapse" aria-labelledby={`h${i}`} data-bs-parent="#faqAcc">
                    <div className="accordion-body">{f.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

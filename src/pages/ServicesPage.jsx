
import React from "react";
import products from "../data/productsData.json";
import { Link } from "react-router-dom";

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Products & Solutions</h1>
        <p className="text-muted">Click any product to view full specification, images and catalogue downloads.</p>

        <div className="row g-4 mt-3">
          {products.map((p) => (
            <div className="col-sm-6 col-lg-4" key={p.id}>
              <div className="card card-custom p-3 h-100 d-flex flex-column">
                <img src={p.images?.[0] || "/Images/default.png"} alt={p.title} className="img-fluid rounded mb-3" style={{height:180, objectFit:'cover'}} />
                <h5>{p.title}</h5>
                <p className="small text-muted">{p.short}</p>
                <div className="mt-auto">
                  <Link to={`/services/${p.id}`} className="btn btn-gold">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";
// import products from "../data/productsData.json";
// import { Helmet } from "react-helmet-async";

// export default function ServicesPage(){
//   return (
//     <section className="section">
//       <Helmet>
//         <title>Products & Solutions — Veracity Infratech</title>
//         <meta name="description" content="Explore Veracity Infratech products: retractable awnings, car parking tensile shades, gazebo structures, polycarbonate systems and more." />
//       </Helmet>

//       <div className="container">
//         <h1 className="section-title">Products & Solutions</h1>
//         <p className="text-muted">Select a product to view full specifications, gallery and catalogue downloads.</p>

//         <div className="row g-4 mt-3">
//           {products.map(p => (
//             <div className="col-sm-6 col-lg-4" key={p.id}>
//               <div className="card-custom p-3 d-flex flex-column h-100">
//                 <img src={p.images?.[0] || "/Images/default.png"} alt={p.title} className="img-fluid rounded mb-3" style={{height:170, objectFit:'cover'}} />
//                 <h5>{p.title}</h5>
//                 <p className="small text-muted">{p.short}</p>
//                 <div className="mt-auto">
//                   <Link to={`/services/${p.id}`} className="btn btn-gold">View Details</Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

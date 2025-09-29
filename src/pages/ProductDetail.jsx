// src/pages/ProductDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/productsData.json";
import { Helmet } from "react-helmet-async";

export default function ProductDetail(){
  const { productId } = useParams();
  const product = products.find(p => p.id === productId);

  if(!product){
    return (
      <section className="section">
        <div className="container">
          <h2>Product not found</h2>
          <Link to="/services" className="btn btn-outline-navy">Back to Products</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <Helmet>
        <title>{product.title} — Veracity Infratech</title>
        <meta name="description" content={product.short} />
        <script type="application/ld+json">{`
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "${product.title}",
  "image": "${product.images?.[0]}",
  "description": "${product.short}",
  "brand": { "@type": "Brand", "name": "Veracity Infratech LLP" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.veracityinfratech.com/services/${product.id}",
    "priceCurrency": "INR",
    "availability": "https://schema.org/InStock"
  }
}
`}</script>

      </Helmet>

      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <img src={product.images?.[0] || "/Images/default.png"} alt={product.title} className="img-fluid rounded card-custom" />
            <div className="row g-2 mt-2">
              {product.gallery?.map((g,i) => (
                <div className="col-4" key={i}>
                  <img src={g} alt={`${product.title} ${i+1}`} className="img-fluid rounded" style={{height:80, objectFit:'cover'}}/>
                </div>
              ))}
            </div>
          </div>

          <div className="col-md-6">
            <h1>{product.title}</h1>
            <p className="text-muted">{product.description}</p>

            <h5>Key Specifications</h5>
            <ul>
              {product.specs.map((s,i) => <li key={i}>{s}</li>)}
            </ul>

            {product.catalogue && (
              <a href={product.catalogue} download className="btn btn-gold mt-2 me-2">Download Catalogue</a>
            )}

            <Link to="/services" className="btn btn-outline-navy mt-2">Back to Products</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

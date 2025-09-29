import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import servicesData from "../data/services.json";

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    const selected = servicesData.find((s) => s.id === parseInt(id));
    setService(selected);
  }, [id]);

  if (!service) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Service not found!</h2>
        <Link to="/">Back to Services</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{service.title}</h1>
      <img
        src={service.image}
        alt={service.title}
        style={{ width: "50%", borderRadius: "8px", marginTop: "10px" }}
      />
      <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
        {service.fullDescription}
      </p>
      <ul style={{ marginTop: "15px" }}>
        <li>Expert Team</li>
        <li>Custom Solutions</li>
        <li>On-time Delivery</li>
        <li>Affordable Pricing</li>
      </ul>
      <Link
        to="/"
        style={{
          marginTop: "20px",
          display: "inline-block",
          padding: "10px 15px",
          backgroundColor: "#007bff",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        Back to Services
      </Link>
    </div>
  );
};

export default ServiceDetails;

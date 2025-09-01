// components/Customers/index.jsx
import React from 'react';
import './Customers.css';
import { FaQuoteLeft } from 'react-icons/fa';
import customersData from '../../mock/customers';


const Customers = () => {
  return (
    <section id="customers" className="customers-section">
      <h2 className="section-title">My Customer</h2>
      <div className="customers-grid">
        {customersData.map(({ id, name, image, testimonial }) => (
          <div key={id} className="customer-card">
            <div className="avatar">
              <img src={image} alt={name} />
            </div>
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial">"{testimonial}"</p>
            <h3 className="name">{name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Customers;

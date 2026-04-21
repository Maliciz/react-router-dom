import React from 'react';
import PageWrapper from '../components/PageWrapper';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <PageWrapper>
      <div className="contact-container">
        <div className="card contact-info">
          <h2>Get in Touch</h2>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>

          <div className="contact-details">
            <div className="detail-item">
              <strong>Email:</strong> balla@gmaiil.com
            </div>
            <div className="detail-item">
              <strong>Phone:</strong> +1 (000) 000-0000
            </div>
            <div className="detail-item">
              <strong>Location:</strong> 123, NYBIB
            </div>
          </div>
        </div>

        <div className="card contact-form-card">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Enter your name" />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Your message here..."></textarea>
            </div>

            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ContactPage;

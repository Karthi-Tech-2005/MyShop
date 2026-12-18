import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <h1>Contact Us</h1>
        <p>We would love to hear from you. Get in touch with us!</p>

        <form className="contact-form">
          <input type="text" placeholder="Enter Your Name" required />

          <input type="email" placeholder="Enter Your Email" required />

          <input type="text" placeholder="Enter Subject" required />

          <textarea
            placeholder="Enter Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;

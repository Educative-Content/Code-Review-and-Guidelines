import React, { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact">
      <h1>📞 Contact Us</h1>
      <p>Have a question or feedback? We'd love to hear from you!</p>

      {submitted ? (
        <p className="thank-you">Thank you for reaching out! We'll get back to you soon.</p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message..." rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      )}
    </div>
  );
}

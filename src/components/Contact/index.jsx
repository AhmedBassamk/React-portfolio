// components/Contact/index.jsx
import React, { useState, useEffect } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: localStorage.getItem('contact_name') || '',
    email: localStorage.getItem('contact_email') || '',
    message: localStorage.getItem('contact_message') || '',
  });

  const [errors, setErrors] = useState({});
  const [charCount, setCharCount] = useState(formData.message.length);

  useEffect(() => {
    localStorage.setItem('contact_name', formData.name);
    localStorage.setItem('contact_email', formData.email);
    localStorage.setItem('contact_message', formData.message);
  }, [formData]);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'message' && value.length > 500) return;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === 'message') setCharCount(value.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};

    if (!formData.name.trim()) validationErrors.name = 'الاسم مطلوب';
    if (!formData.email.trim()) validationErrors.email = 'البريد الإلكتروني مطلوب';
    else if (!validateEmail(formData.email)) validationErrors.email = 'البريد الإلكتروني غير صالح';
    if (!formData.message.trim()) validationErrors.message = 'الرسالة مطلوبة';

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert('تم إرسال الرسالة بنجاح!');
      setFormData({ name: '', email: '', message: '' });
      setCharCount(0);
      localStorage.clear();
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Contact Me</h2>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          الاسم:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label>
          البريد الإلكتروني:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>

        <label>
          الرسالة:
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            maxLength="500"
          />
          <div className="char-count">{charCount}/500</div>
          {errors.message && <small className="error">{errors.message}</small>}
        </label>

        <button type="submit" disabled={Object.keys(errors).length > 0}>
          إرسال
        </button>
      </form>
    </section>
  );
};

export default Contact;

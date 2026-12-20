import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import StatusAlert from '../common/StatusAlert.jsx';
import api from '../../services/api.js';

const initialForm = { fullName: '', phone: '', message: '' };

function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    else if (form.fullName.trim().length < 2) nextErrors.fullName = 'Full name is too short.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    else if (form.phone.trim().length < 9) nextErrors.phone = 'Please enter a valid phone number.';
    if (!form.message.trim()) nextErrors.message = 'Message is required.';
    else if (form.message.trim().length < 10) nextErrors.message = 'Message should be at least 10 characters.';
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await api.createInquiry(form);
      setForm(initialForm);
      setErrors({});
      setStatus({ type: 'success', message: result.message || 'Thank you! Your inquiry was sent.' });
    } catch (error) {
      const serverErrors = error.errors || {};
      if (Object.keys(serverErrors).length > 0) {
        setErrors(serverErrors);
      }
      setStatus({
        type: 'error',
        message: error.message || 'Could not send your message. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card-surface p-4 p-md-5">
      <h3 className="mb-2">Send an Inquiry</h3>
      <p className="text-muted-custom mb-4">
        Have a question or want to place an inquiry? Send us a message.
      </p>

      <StatusAlert status={status} />

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="fullName" className="form-label">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            autoComplete="name"
          />
          {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. +251 7..."
            autoComplete="tel"
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="form-label">Message *</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            className={`form-control ${errors.message ? 'is-invalid' : ''}`}
            value={form.message}
            onChange={handleChange}
            placeholder="How can we help you?"
          />
          {errors.message && <div className="invalid-feedback">{errors.message}</div>}
        </div>

        <button type="submit" className="btn btn-brand" disabled={isSubmitting}>
          <FiSend className="me-2" aria-hidden="true" />
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;

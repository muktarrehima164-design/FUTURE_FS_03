import { useState } from 'react';
import { FiCalendar, FiClock, FiUsers } from 'react-icons/fi';
import StatusAlert from '../common/StatusAlert.jsx';
import api from '../../services/api.js';

const initialForm = {
  fullName: '',
  phone: '',
  date: '',
  time: '',
  partySize: '2',
  note: ''
};

function ReservationForm() {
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
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    else if (form.fullName.trim().length < 2) next.fullName = 'Full name is too short.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    else if (form.phone.trim().length < 9) next.phone = 'Please enter a valid phone number.';
    if (!form.date) next.date = 'Please select a date.';
    if (!form.time) next.time = 'Please select a time.';
    if (!form.partySize || Number(form.partySize) < 1 || Number(form.partySize) > 30) {
      next.partySize = 'Party size must be between 1 and 30.';
    }
    return next;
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
      const result = await api.createReservation(form);
      setForm(initialForm);
      setErrors({});
      setStatus({ type: 'success', message: result.message || 'Reservation request received.' });
    } catch (error) {
      const serverErrors = error.errors || {};
      if (Object.keys(serverErrors).length > 0) setErrors(serverErrors);
      setStatus({
        type: 'error',
        message: error.message || 'Could not submit the reservation. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card-surface p-4 p-md-5">
      <h3 className="mb-2">Reservation Request</h3>
      <p className="text-muted-custom mb-4">
        Fill in the details below. Teqwa staff can confirm your request by phone.
      </p>

      <StatusAlert status={status} />

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="fullName" className="form-label">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
              value={form.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
            />
            {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
          </div>

          <div className="col-md-6">
            <label htmlFor="phone" className="form-label">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
              value={form.phone}
              onChange={handleChange}
              placeholder="+251 7..."
              autoComplete="tel"
            />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>

          <div className="col-md-4">
            <label htmlFor="date" className="form-label"><FiCalendar className="me-1" />Date *</label>
            <input
              id="date"
              name="date"
              type="date"
              className={`form-control ${errors.date ? 'is-invalid' : ''}`}
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <div className="invalid-feedback">{errors.date}</div>}
          </div>

          <div className="col-md-4">
            <label htmlFor="time" className="form-label"><FiClock className="me-1" />Time *</label>
            <input
              id="time"
              name="time"
              type="time"
              className={`form-control ${errors.time ? 'is-invalid' : ''}`}
              value={form.time}
              onChange={handleChange}
            />
            {errors.time && <div className="invalid-feedback">{errors.time}</div>}
          </div>

          <div className="col-md-4">
            <label htmlFor="partySize" className="form-label"><FiUsers className="me-1" />Party Size *</label>
            <input
              id="partySize"
              name="partySize"
              type="number"
              min="1"
              max="30"
              className={`form-control ${errors.partySize ? 'is-invalid' : ''}`}
              value={form.partySize}
              onChange={handleChange}
            />
            {errors.partySize && <div className="invalid-feedback">{errors.partySize}</div>}
          </div>

          <div className="col-12">
            <label htmlFor="note" className="form-label">Note (optional)</label>
            <textarea
              id="note"
              name="note"
              rows="4"
              className="form-control"
              value={form.note}
              onChange={handleChange}
              placeholder="Any special request?"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-brand mt-4" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Request Reservation'}
        </button>
      </form>
    </div>
  );
}

export default ReservationForm;

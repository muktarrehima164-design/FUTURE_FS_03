import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusAlert from '../../components/common/StatusAlert.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function AdminLogin() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.email.trim() || !form.password.trim()) {
      setStatus({ type: 'error', message: 'Email and password are required.' });
      return;
    }

    setIsSubmitting(true);
    try {
      await login(form);
      const destination = location.state?.from?.pathname || '/admin/dashboard';
      navigate(destination, { replace: true });
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Login failed.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title="Admin Login" subtitle="Restricted area for Teqwa staff." />
      <section className="section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-7 col-lg-5">
              <div className="card-surface p-4 p-md-5">
                <h3 className="mb-3">Sign in</h3>
                <p className="text-muted-custom mb-4">Use your admin credentials to manage the website.</p>

                <StatusAlert status={status} />

                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="admin@teqwa.local"
                      autoComplete="username"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className="form-control"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter password"
                      autoComplete="current-password"
                    />
                  </div>
                  <button type="submit" className="btn btn-brand w-100" disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in...' : 'Login'}
                  </button>
                </form>

                <div className="d-flex justify-content-between mt-3 small">
                  <Link to="/">Back to website</Link>
                  <span className="placeholder-note">Secure admin area</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AdminLogin;

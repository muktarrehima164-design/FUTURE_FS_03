import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader.jsx';
import StatusAlert from '../../components/common/StatusAlert.jsx';
import StatsGrid from '../../components/admin/StatsGrid.jsx';
import RequestTable from '../../components/admin/RequestTable.jsx';
import MenuManager from '../../components/admin/MenuManager.jsx';
import CategoryManager from '../../components/admin/CategoryManager.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../services/api.js';

const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'menu', label: 'Menu Items' },
  { key: 'categories', label: 'Categories' }
];

function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(true);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const [statsResult, inquiryResult, reservationResult, menuResult, categoryResult] =
        await Promise.all([
          api.getAdminStats(),
          api.getAdminInquiries(),
          api.getAdminReservations(),
          api.getAdminMenuItems(),
          api.getAdminCategories()
        ]);

      setStats(statsResult.data || null);
      setInquiries(inquiryResult.data || []);
      setReservations(reservationResult.data || []);
      setMenuItems(menuResult.data || []);
      setCategories(categoryResult.data || []);
    } catch (error) {
      if (error.status === 401) {
        logout();
        navigate('/admin/login', { replace: true });
        return;
      }
      setStatus({
        type: 'error',
        message: error.message || 'Could not load dashboard data.'
      });
    } finally {
      setLoading(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const handleStatusChange = async (type, id, nextStatus) => {
    try {
      if (type === 'inquiries') {
        const result = await api.updateInquiryStatus(id, nextStatus);
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? result.data : item))
        );
      } else {
        const result = await api.updateReservationStatus(id, nextStatus);
        setReservations((prev) =>
          prev.map((item) => (item.id === id ? result.data : item))
        );
      }

      const statsResult = await api.getAdminStats();
      setStats(statsResult.data || null);
      setStatus({ type: 'success', message: 'Status updated.' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Could not update status.' });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle={`Manage Teqwa content and customer requests${admin?.name ? ` — ${admin.name}` : ''}.`}
      />

      <section className="section-padding">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <div className="d-flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`btn ${activeTab === tab.key ? 'btn-brand' : 'btn-brand-outline'}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-outline-secondary" onClick={refreshAll}>
                Refresh
              </button>
              <button type="button" className="btn btn-outline-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>

          <StatusAlert status={status} />

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: 'var(--color-amber)' }} role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted-custom mt-3 mb-0">Loading dashboard...</p>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <>
                  <StatsGrid stats={stats} />
                  <div className="row g-4">
                    <div className="col-lg-6">
                      <RequestTable
                        type="inquiries"
                        rows={inquiries}
                        onStatusChange={(id, nextStatus) =>
                          handleStatusChange('inquiries', id, nextStatus)
                        }
                      />
                    </div>
                    <div className="col-lg-6">
                      <RequestTable
                        type="reservations"
                        rows={reservations}
                        onStatusChange={(id, nextStatus) =>
                          handleStatusChange('reservations', id, nextStatus)
                        }
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'menu' && (
                <MenuManager categories={categories} items={menuItems} onRefresh={refreshAll} />
              )}

              {activeTab === 'categories' && (
                <CategoryManager categories={categories} onRefresh={refreshAll} />
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default AdminDashboard;

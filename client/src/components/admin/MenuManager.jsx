import { useEffect, useState } from 'react';
import api from '../../services/api.js';
import StatusAlert from '../common/StatusAlert.jsx';

const emptyForm = {
  categoryId: '',
  name: '',
  description: '',
  price: '',
  imageUrl: '',
  available: true
};

function MenuManager({ categories, items, onRefresh }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!form.categoryId && categories.length > 0) {
      setForm((prev) => ({ ...prev, categoryId: String(categories[0].id) }));
    }
  }, [categories, form.categoryId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      categoryId: String(item.categoryId),
      name: item.name,
      description: item.description || '',
      price: String(item.price),
      imageUrl: item.imageUrl || '',
      available: Boolean(item.available)
    });
    setStatus({ type: '', message: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      categoryId: categories.length ? String(categories[0].id) : ''
    });
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const payload = {
      categoryId: Number(form.categoryId),
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      imageUrl: form.imageUrl.trim(),
      available: Boolean(form.available)
    };

    setSaving(true);
    try {
      if (editingId) {
        await api.updateMenuItem(editingId, payload);
        setStatus({ type: 'success', message: 'Menu item updated.' });
      } else {
        await api.createMenuItem(payload);
        setStatus({ type: 'success', message: 'Menu item created.' });
      }
      cancelEdit();
      await onRefresh();
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Could not save menu item.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    setStatus({ type: '', message: '' });
    try {
      await api.deleteMenuItem(item.id);
      setStatus({ type: 'success', message: 'Menu item deleted.' });
      if (editingId === item.id) cancelEdit();
      await onRefresh();
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Could not delete menu item.' });
    }
  };

  return (
    <div className="card-surface p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h5 className="mb-0">Menu Management</h5>
        <span className="text-muted-custom small">{items.length} item(s)</span>
      </div>

      <StatusAlert status={status} />

      <form onSubmit={handleSubmit} className="row g-3 mb-4 border-bottom pb-4">
        <div className="col-md-3">
          <label className="form-label">Category</label>
          <select
            name="categoryId"
            className="form-select"
            value={form.categoryId}
            onChange={handleChange}
            required
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Name</label>
          <input
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-2">
          <label className="form-label">Price (ETB)</label>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            className="form-control"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">Description</label>
          <input
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-8">
          <label className="form-label">Image URL (optional)</label>
          <input
            name="imageUrl"
            type="url"
            className="form-control"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>
        <div className="col-md-2 d-flex align-items-end">
          <div className="form-check mb-2">
            <input
              id="available"
              name="available"
              type="checkbox"
              className="form-check-input"
              checked={form.available}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="available">Available</label>
          </div>
        </div>
        <div className="col-md-2 d-flex align-items-end gap-2 mb-1">
          <button className="btn btn-brand w-100" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update' : 'Add'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.price} ETB</td>
                <td>
                  <span className={`badge ${item.available ? 'bg-success' : 'bg-secondary'}`}>
                    {item.available ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => startEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MenuManager;
